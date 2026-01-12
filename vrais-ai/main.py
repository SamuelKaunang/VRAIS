import cv2
import numpy as np
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="VRAIS AI Service", version="1.0.0")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SIFTResult(BaseModel):
    keypoints_count: int
    descriptors_shape: list[int] | None = None
    message: str = ""

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "vrais-ai", "version": "1.0.0"}

@app.post("/analyze/sift")
async def analyze_sift(file: UploadFile = File(...)):
    """
    Extract SIFT features from an uploaded image.
    Returns the number of keypoints found.
    """
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")
    
    try:
        # Read image to memory
        contents = await file.read()
        nparr = np.frombuffer(contents, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_GRAYSCALE)
        
        if img is None:
            raise HTTPException(status_code=400, detail="Could not decode image")

        # Initialize SIFT detector
        sift = cv2.SIFT_create()
        
        # Detect keypoints and compute descriptors
        keypoints, descriptors = sift.detectAndCompute(img, None)
        
        desc_shape = None
        if descriptors is not None:
            desc_shape = list(descriptors.shape)
            
        logger.info(f"SIFT analysis complete. Found {len(keypoints)} keypoints.")
            
        return {
            "success": True,
            "keypoints_count": len(keypoints),
            "descriptors_shape": desc_shape,
            "message": "SIFT analysis successful"
        }
        
    except Exception as e:
        logger.error(f"Error processing image: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Internal processing error: {str(e)}")

@app.post("/match/sift")
async def match_sift(source: UploadFile = File(...), target: UploadFile = File(...)):
    """
    Compare two images using SIFT feature matching.
    Returns a match score (number of good matches).
    """
    try:
        # Read source image
        source_content = await source.read()
        source_arr = np.frombuffer(source_content, np.uint8)
        img1 = cv2.imdecode(source_arr, cv2.IMREAD_GRAYSCALE)

        # Read target image
        target_content = await target.read()
        target_arr = np.frombuffer(target_content, np.uint8)
        img2 = cv2.imdecode(target_arr, cv2.IMREAD_GRAYSCALE)
        
        if img1 is None or img2 is None:
            raise HTTPException(status_code=400, detail="Could not decode one or both images")

        # Initialize SIFT
        sift = cv2.SIFT_create()

        # Find keypoints and descriptors
        kp1, des1 = sift.detectAndCompute(img1, None)
        kp2, des2 = sift.detectAndCompute(img2, None)

        if des1 is None or des2 is None:
             return {
                "success": True,
                "match_score": 0,
                "message": "No descriptors found in one or both images"
            }

        # FLANN parameters
        FLANN_INDEX_KDTREE = 1
        index_params = dict(algorithm=FLANN_INDEX_KDTREE, trees=5)
        search_params = dict(checks=50)

        flann = cv2.FlannBasedMatcher(index_params, search_params)
        matches = flann.knnMatch(des1, des2, k=2)

        # Ratio test (Lowe's ratio test)
        good_matches = []
        for m, n in matches:
            if m.distance < 0.7 * n.distance:
                good_matches.append(m)

        score = len(good_matches)
        
        return {
            "success": True,
            "match_score": score,
            "keypoints_source": len(kp1),
            "keypoints_target": len(kp2),
            "message": f"Found {score} good matches"
        }

    except Exception as e:
        logger.error(f"Error matching images: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Internal processing error: {str(e)}")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
