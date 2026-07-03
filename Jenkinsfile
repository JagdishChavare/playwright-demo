pipeline {
  agent any

  stages {

    stage('Install Dependencies') {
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

    stage('Generate Allure Report') {
      steps {
        bat 'npx allure generate allure-results --clean -o allure-report'
      }
    }

    stage('Publish Allure Report') {
      steps {
        allure includeProperties: false,
               jdk: '',
               results: [[path: 'allure-results']]
      }
    }
  }

 post {
  always {
    emailext (
      to: 'jagdish.chavare@theonetechnologies.co.in',
      subject: "Playwright Test Report - ${currentBuild.result}",
      body: "Allure report generated. Check Jenkins build: ${BUILD_URL}",
      attachmentsPattern: 'allure-report/index.html'
    )

    bat 'if exist .env del .env'
    bat 'if exist allure-results rmdir /s /q allure-results'
    bat 'if exist allure-report rmdir /s /q allure-report'
  }
}
}