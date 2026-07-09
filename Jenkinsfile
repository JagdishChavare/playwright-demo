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

        // Create ZIP of Allure Report
        bat '''
        if exist allure-report (
            powershell -Command "Compress-Archive -Path 'allure-report\\*' -DestinationPath 'allure-report.zip' -Force"
        )
        '''

        // Send email with ZIP attachment
        emailext(
            to: 'jagdish.chavare@theonetechnologies.co.in',
            subject: "Playwright Report - ${currentBuild.currentResult}",
            body: """
            Test execution completed.

            Build: ${env.BUILD_URL}

            The Allure report is attached as a ZIP file.
            Extract the ZIP and open index.html to view the report.
            """,
            attachmentsPattern: 'allure-report.zip'
        )

        // Cleanup
        bat 'if exist .env del .env'
        bat 'if exist allure-results rmdir /s /q allure-results'
        bat 'if exist allure-report rmdir /s /q allure-report'
        bat 'if exist allure-report.zip del allure-report.zip'
    }
}
}