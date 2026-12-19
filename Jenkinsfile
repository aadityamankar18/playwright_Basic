pipeline {
    agent any
    tools {
        nodejs 'nodejs-18'   // Must match the NodeJS name in Jenkins global tools
    }
    stages {
        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }
        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install --with-deps'
            }
        }
        stage('Run Tests') {
            steps {
                bat 'npx playwright test'
            }
        }
    }
}