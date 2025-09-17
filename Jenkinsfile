pipeline {
    agent any

    environment {
        CI = "true"  // ✅ Playwright detects CI
    }

    stages {
        stage('Checkout Local Project') {
            steps {
                script {
                    def sourceDir = "C:\\Users\\damod\\OneDrive\\Desktop\\qacodechallenge\\qa-code-challenge"
                    def targetDir = "${env.WORKSPACE}"

                    echo "📂 Copying project from local branch"
                    // Clean workspace first
                    bat "del /q \"${targetDir}\\*\" || exit 0"
                    bat "for /d %%i in (\"${targetDir}\\*\") do rmdir /s /q \"%%i\" || exit 0"
                    // Copy everything
                    bat "xcopy \"${sourceDir}\" \"${targetDir}\" /E /I /Y"
                }
            }
        }

        stage('Install Dependencies') {
            steps {
                echo "📦 Installing Node.js dependencies..."
                bat 'node -v'
                bat 'npm -v'
                bat 'npm install'
            }
        }

        stage('Install Playwright Chromium') {
            steps {
                echo "🌐 Installing Playwright Chromium only..."
                bat 'npx playwright install chromium'
            }
        }

        stage('Start Dev Server') {
            steps {
                echo "🚀 Starting dev server in background..."
                bat 'start /B cmd /C "npm run dev > dev-server.log 2>&1"'
                // Wait a few seconds for server to boot
                bat 'ping -n 10 127.0.0.1 >nul'
            }
        }

        stage('Clean Allure Results') {
            steps {
                echo "🧹 Cleaning old Allure results..."
                bat 'if exist allure-results rmdir /s /q allure-results'
                bat 'if exist allure-report rmdir /s /q allure-report'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                script {
                    echo "🧪 Running Playwright tests with Allure..."
                    catchError(buildResult: 'UNSTABLE', stageResult: 'FAILURE') {
                        bat 'npx playwright test --project=Chromium --retries=0'
                    }
                }
            }
        }

        stage('Publish Allure Report') {
            steps {
                echo "📊 Publishing Allure report..."
                // assumes Allure plugin is configured in Jenkins (Global Tool Config)
                allure includeProperties: false, jdk: '', results: [[path: 'allure-results']]
            }
        }
    }

    post {
        always {
            echo "📦 Archiving Allure raw results..."
            archiveArtifacts artifacts: 'allure-results/**', allowEmptyArchive: true

            echo "🛑 Stopping Dev Server..."
            bat 'taskkill /F /IM node.exe /T || exit 0'
        }
    }
}
