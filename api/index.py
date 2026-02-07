import sys
import os

# Add the apps/api directory to the path so 'src' imports work
sys.path.append(os.path.join(os.path.dirname(__file__), "..", "apps", "api"))

from src.main import app
from mangum import Mangum

# Wrap the FastAPI app with Mangum for Vercel's serverless environment
handler = Mangum(app)
