#!/bin/bash
# Setup GitHub Pages for Privacy Policy
# Run this after logging in with: gh auth login

set -e

echo "=== Setting up Privacy Policy on GitHub Pages ==="

# Create temp directory
TEMP_DIR=$(mktemp -d)
cd "$TEMP_DIR"
git init

# Copy privacy policy
cp /home/ubuntu/.openclaw/workspace/quran-app/docs/PRIVACY_POLICY.md README.md

# Create index.html
cat > index.html << 'EOF'
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Quran App - Privacy Policy</title>
    <style>
        * { box-sizing: border-box; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 40px 20px;
            line-height: 1.7;
            color: #333;
            background: #fafafa;
        }
        h1 { color: #1F4E3D; border-bottom: 2px solid #1F4E3D; padding-bottom: 10px; }
        h2 { color: #2d5a47; margin-top: 35px; }
        h3 { color: #3d6a57; }
        ul { padding-left: 25px; }
        li { margin: 8px 0; }
        strong { color: #1F4E3D; }
        a { color: #1F4E3D; }
        code { background: #e8e8e8; padding: 2px 8px; border-radius: 4px; font-size: 0.9em; }
        .container { background: white; padding: 40px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .footer { text-align: center; margin-top: 40px; color: #666; font-size: 0.9em; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Privacy Policy for Quran App</h1>
        <p><strong>Last Updated:</strong> March 24, 2026</p>

        <h2>1. Introduction</h2>
        <p>Welcome to Quran App ("we," "our," or "us"). We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application.</p>

        <h2>2. Information We Collect</h2>
        <h3>2.1 Personal Information</h3>
        <ul>
            <li><strong>Account Information:</strong> Email address, name (optional)</li>
            <li><strong>Usage Data:</strong> Reading progress, bookmarks, memorization status</li>
            <li><strong>Device Information:</strong> Device type, operating system version</li>
        </ul>

        <h3>2.2 Automatically Collected Information</h3>
        <ul>
            <li>App usage statistics</li>
            <li>Crash reports (for app stability improvement)</li>
            <li>Performance metrics</li>
        </ul>

        <h2>3. How We Use Your Information</h2>
        <ul>
            <li>To provide and maintain our service</li>
            <li>To sync your reading progress across devices</li>
            <li>To improve the app experience</li>
            <li>To send important notifications about the app</li>
            <li>To respond to your requests and support needs</li>
        </ul>

        <h2>4. Data Storage and Security</h2>
        <ul>
            <li>Your data is stored securely on our servers</li>
            <li>We use industry-standard encryption (HTTPS/TLS)</li>
            <li>We implement appropriate security measures to protect your data</li>
        </ul>

        <h2>5. Data Sharing</h2>
        <p>We do NOT:</p>
        <ul>
            <li>Sell your personal information</li>
            <li>Share your data with third parties for marketing purposes</li>
            <li>Use your data for advertising beyond what you explicitly consent to</li>
        </ul>

        <h2>6. Your Rights</h2>
        <p>You have the right to:</p>
        <ul>
            <li>Access your personal data</li>
            <li>Request deletion of your account and data</li>
            <li>Export your data</li>
            <li>Opt-out of analytics collection</li>
        </ul>

        <h2>7. Children's Privacy</h2>
        <p>Our app is suitable for all ages. We do not knowingly collect personal information from children under 13 without parental consent.</p>

        <h2>8. Changes to This Policy</h2>
        <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.</p>

        <h2>9. Contact Us</h2>
        <p>If you have questions about this Privacy Policy, please contact us at:</p>
        <ul>
            <li><strong>Email:</strong> support@quranapp.com</li>
        </ul>

        <div class="footer">
            <p>Quran App is developed by LearnLab</p>
        </div>
    </div>
</body>
</html>
EOF

# Add all files
git add .
git commit -m "Add privacy policy for Quran App"

# Create GitHub repo
echo "Creating GitHub repository..."
gh repo create quran-app-privacy --public --source=. --remote=origin --push

# Get the username
USERNAME=$(gh api user -q .login)

echo ""
echo "✅ Repository created!"
echo ""
echo "Now enable GitHub Pages:"
echo "1. Go to: https://github.com/$USERNAME/quran-app-privacy/settings/pages"
echo "2. Under 'Source', select 'Deploy from a branch'"
echo "3. Select 'main' branch and '/ (root)' folder"
echo "4. Click Save"
echo ""
echo "Your Privacy Policy URL will be:"
echo "https://$USERNAME.github.io/quran-app-privacy/"

# Try to enable Pages via API
echo ""
echo "Attempting to enable GitHub Pages via API..."
gh api "repos/$USERNAME/quran-app-privacy/pages" -X POST -f source='{"branch":"main"}' 2>/dev/null || echo "Please enable manually via the URL above"

# Cleanup
cd /home/ubuntu/.openclaw/workspace
rm -rf "$TEMP_DIR"
