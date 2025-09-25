pipeline {
    agent any

    parameters {
        choice(
            name: 'BRANCH',
            choices: ['damodar-mekala-before-fix', 'damodar-mekala-after-fix'],
            description: 'Which local branch to build and test?'
        )
    }

    environment {
        CI = "true"  // So Playwright knows it’s in CI
    }

    stages {
        stage('Checkout Local Project') {
            steps {
                script {
                    def sourceDir = "C:\\Users\\damod\\OneDrive\\Desktop\\qacodechallenge\\qa-code-challenge"
                    def targetDir = "${env.WORKSPACE}"

                    echo "Copying project into Jenkins workspace..."
                    bat "del /q \"${targetDir}\\*\""
                    bat "for /d %%i in (\"${targetDir}\\*\") do rmdir /s /q \"%%i\""

                    // Copy EVERYTHING including .git folder
                    bat "xcopy \"${sourceDir}\" \"${targetDir}\" /E /I /Y /H"

                    dir(targetDir) {
                        echo "Switching branch to ${params.BRANCH}"
                        bat "git checkout ${params.BRANCH}"
                    }
                }
            }
        }

        stage('Install Dependencies') {
            steps {
                script {
                    if (fileExists("${WORKSPACE}\\node_modules")) {
                        echo "node_modules already exists, skipping npm install"
                    } else {
                        echo "Installing Node.js dependencies..."
                        bat 'node -v'
                        bat 'npm -v'
                        bat 'npm ci'
                    }
                }
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                script {
                    if (fileExists("${WORKSPACE}\\.playwright")) {
                        echo "Playwright browsers already installed"
                    } else {
                        echo " Installing Playwright Chromium browser..."
                        bat 'npx playwright install chromium'
                    }
                }
            }
        }

        stage('Start Dev Server') {
            steps {
                echo " Starting dev server in background..."
                bat 'start /B cmd /C "npm run dev > dev-server.log 2>&1"'
                bat 'ping -n 10 127.0.0.1 >nul'  // wait ~10s
            }
        }

        stage('Clean Allure Results') {
            steps {
                bat 'if exist allure-results rmdir /s /q allure-results'
                bat 'if exist allure-report rmdir /s /q allure-report'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                script {
                    echo " Running Playwright tests on Chromium..."
                    catchError(buildResult: 'UNSTABLE', stageResult: 'FAILURE') {
                        bat 'npx playwright test --project=Chromium --retries=0'
                    }
                }
            }
        }

        stage('Publish Allure Report') {
            steps {
                echo " Publishing Allure report..."
                allure includeProperties: false, jdk: '', results: [[path: 'allure-results']]
            }
        }
    }

    post {
        always {
            echo " Archiving raw test results..."
            archiveArtifacts artifacts: 'allure-results/**', allowEmptyArchive: true
            archiveArtifacts artifacts: 'test-results/**', allowEmptyArchive: true
        }
    }
}
