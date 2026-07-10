pipeline {
    agent any

    stages {

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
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

        stage('Run Playwright Tests') {
            steps {
                catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                    bat 'npx playwright test'
                }
            }
        }

        stage('Generate Allure Report') {
            steps {
                catchError(buildResult: 'FAILURE', stageResult: 'UNSTABLE') {
                    bat 'npx allure generate allure-results --clean -o allure-report'
                }
            }
        }

        stage('Zip Allure Report') {
            steps {
                bat '''
                powershell -Command "Compress-Archive -Path 'allure-report\\*' -DestinationPath 'allure-report.zip' -Force"
                '''

                bat 'dir allure-report.zip'
            }
        }

        stage('Publish Allure Report') {
            steps {
                allure(
                    includeProperties: false,
                    jdk: '',
                    results: [[path: 'allure-results']]
                )
            }
        }
    }


    post {

        always {

            emailext(
                to: 'jagdish.chavare@theonetechnologies.co.in',
                subject: "Playwright Allure Report - Build #${env.BUILD_NUMBER} - ${currentBuild.currentResult}",
                body: """
<html>
<body>

<h3>Playwright Test Execution Completed</h3>

<p>
Build Status:
<b>${currentBuild.currentResult}</b>
</p>

<p>
Build Number:
${env.BUILD_NUMBER}
</p>

<p>
Jenkins Build:
<a href="${env.BUILD_URL}">
${env.BUILD_URL}
</a>
</p>

<p>
Allure Report is attached as ZIP file.
</p>

<p>
Extract the ZIP and open:
<b>index.html</b>
</p>

<br>

Thanks,<br>
Automation Team

</body>
</html>
                """,
                mimeType: 'text/html',
                attachmentsPattern: 'allure-report.zip',
                attachLog: false
            )


            // Cleanup
            bat 'if exist .env del .env'
            bat 'if exist allure-results rmdir /s /q allure-results'
            bat 'if exist allure-report rmdir /s /q allure-report'
            bat 'if exist allure-report.zip del allure-report.zip'
        }
    }
}