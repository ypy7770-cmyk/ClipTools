#!/bin/bash
# Render start script for ClipTools API
cd backend
uvicorn main:app --host 0.0.0.0 --port $PORT
