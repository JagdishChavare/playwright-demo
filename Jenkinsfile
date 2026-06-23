pipeline {
    agent any

    stages {

        stage('Install') {
            steps {
                bat 'npm install'
            }
        }

        stage('Install Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Auth Setup') {
            steps {
                 bat 'npx playwright test --project=setup'
            }
        }

        stage('Run Tests') {
            steps {
                 bat 'npx playwright test --project=chromium'
            }
        }
    }
}