#!/bin/bash

# Load environment variables from .env
if [ -f .env ]; then
  export $(grep -v '^#' .env | xargs)
fi

# Check if project ID is set
if [ -z "$VITE_FIREBASE_PROJECT_ID" ]; then
  echo "❌ Error: VITE_FIREBASE_PROJECT_ID is not set in .env"
  exit 1
fi

# Build the project
echo "📦 Building project..."
npm run build

if [ $? -ne 0 ]; then
  echo "❌ Build failed"
  exit 1
fi

# Deploy to Firebase
echo "🚀 Deploying to Firebase project: $VITE_FIREBASE_PROJECT_ID"
firebase deploy --only hosting --project "$VITE_FIREBASE_PROJECT_ID"

if [ $? -eq 0 ]; then
  echo "✅ Deployment successful!"
  echo "🌐 Your site is live at: https://$VITE_FIREBASE_PROJECT_ID.web.app"
else
  echo "❌ Deployment failed"
  exit 1
fi
