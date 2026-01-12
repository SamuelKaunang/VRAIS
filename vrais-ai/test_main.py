from fastapi.testclient import TestClient
import numpy as np
import cv2
import io
import pytest
from main import app

client = TestClient(app)

def create_dummy_image():
    # Create a simple 200x200 black image with a white square
    img = np.zeros((200, 200), dtype=np.uint8)
    cv2.rectangle(img, (50, 50), (150, 150), (255), -1)
    
    # Encode as PNG
    _, png = cv2.imencode(".png", img)
    return io.BytesIO(png.tobytes())

def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_analyze_sift():
    img_file = create_dummy_image()
    response = client.post(
        "/analyze/sift",
        files={"file": ("test.png", img_file, "image/png")}
    )
    
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    # A simple square definitely has corners/keypoints
    assert data["keypoints_count"] > 0
    assert data["descriptors_shape"] is not None

def test_match_sift_identical():
    # Match image with itself should be perfect
    img1 = create_dummy_image()
    img2 = create_dummy_image() # Create fresh stream
    
    response = client.post(
        "/match/sift",
        files={
            "source": ("source.png", img1, "image/png"),
            "target": ("target.png", img2, "image/png")
        }
    )
    
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["match_score"] > 0
    # In perfect match, score should vary but be significant
    
def test_invalid_image():
    response = client.post(
        "/analyze/sift",
        files={"file": ("test.txt", io.BytesIO(b"not an image"), "text/plain")}
    )
    # FastAPI/Starlette might accept it but our logic checks content_type
    if response.status_code != 400:
       # Or maybe cv2 fails
       data = response.json()
       # Depending on how we handled it. Logic says: HTTPException 400 if content_type not image
       assert response.status_code == 400
