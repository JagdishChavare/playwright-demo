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

    stage('Setup Environment') {
      steps {
        withCredentials([file(credentialsId: 'env-file', variable: 'ENV_FILE')]) {
          bat 'copy "%ENV_FILE%" .env'
        }
      }
    }

    stage('Run Tests') {
      steps {
        bat 'npx playwright test'
      }
    }
  }

  post {
    always {
      bat 'if exist .env del .env'
    }
  }
}