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
                withCredentials([
                    string(credentialsId: 'app-url', variable: 'URL'),
                    string(credentialsId: 'app-name', variable: 'NAME'),
                    string(credentialsId: 'app-email', variable: 'EMAIL'),
                    string(credentialsId: 'app-password', variable: 'PASSWORD'),
                    string(credentialsId: 'login-mail', variable: 'LOGINMAIL'),
                    string(credentialsId: 'login-pass', variable: 'LOGINPASS')
                ]) {
                    bat 'npx playwright test tests/auth.setup.ts'
                }
            }
        }

        stage('Run Tests') {
            steps {
                withCredentials([
                    string(credentialsId: 'app-url', variable: 'URL'),
                    string(credentialsId: 'app-name', variable: 'NAME'),
                    string(credentialsId: 'app-email', variable: 'EMAIL'),
                    string(credentialsId: 'app-password', variable: 'PASSWORD'),
                    string(credentialsId: 'login-mail', variable: 'LOGINMAIL'),
                    string(credentialsId: 'login-pass', variable: 'LOGINPASS')
                ]) {
                    bat 'npx playwright test'
                }
            }
        }
    }
}