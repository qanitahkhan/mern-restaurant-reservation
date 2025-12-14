pipeline {
    agent any
    
    environment {
        DOCKER_IMAGE = "selenium-tests"
        APP_PORT = "5173"
        GIT_COMMIT_EMAIL = sh(
            script: "git log -1 --pretty=format:'%ae'",
            returnStdout: true
        ).trim()
    }
    
    stages {
        stage('Checkout Application') {
            steps {
                echo 'Checking out application code...'
                checkout scm
            }
        }
        
        stage('Checkout Tests') {
            steps {
                echo 'Checking out test code...'
                dir('tests') {
                    git branch: 'main',
                        url: 'https://github.com/qanitahkhan/mern-restaurant-tests.git'
                }
            }
        }
        
        stage('Install Dependencies') {
            steps {
                echo 'Installing application dependencies...'
                sh '''
                    npm install
                '''
            }
        }
        
        stage('Start Application') {
            steps {
                echo 'Starting application...'
                sh '''
                    # Kill any existing process on port 5173
                    pkill -f "vite" || true
                    
                    # Start application in background
                    nohup npm run dev > app.log 2>&1 &
                    
                    # Wait for application to start
                    sleep 10
                    
                    # Check if application is running
                    curl -f http://localhost:${APP_PORT} || (cat app.log && exit 1)
                '''
            }
        }
        
        stage('Build Test Docker Image') {
            steps {
                dir('tests') {
                    echo 'Building Docker image for tests...'
                    sh '''
                        docker build -t ${DOCKER_IMAGE}:${BUILD_NUMBER} .
                    '''
                }
            }
        }
        
        stage('Run Selenium Tests') {
            steps {
                dir('tests') {
                    echo 'Running Selenium tests in Docker...'
                    sh '''
                        # Create test-results directory
                        mkdir -p test-results
                        
                        # Run tests in Docker container
                        docker run --rm \
                            --network host \
                            -v $(pwd)/test-results:/app/test-results \
                            ${DOCKER_IMAGE}:${BUILD_NUMBER}
                    '''
                }
            }
        }
    }
    
    post {
        always {
            echo 'Stopping application...'
            sh 'pkill -f "vite" || true'
            
            // Archive test results
            junit '**/test-results/*.xml'
            
            // Publish HTML report
            publishHTML([
                allowMissing: false,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'tests/test-results',
                reportFiles: 'report.html',
                reportName: 'Test Report'
            ])
            
            // Email test results
            emailext(
                subject: "Jenkins Build ${currentBuild.result}: ${env.JOB_NAME} - Build #${env.BUILD_NUMBER}",
                body: """
                    <h2>Build ${currentBuild.result}</h2>
                    
                    <p><strong>Job:</strong> ${env.JOB_NAME}</p>
                    <p><strong>Build Number:</strong> ${env.BUILD_NUMBER}</p>
                    <p><strong>Build Status:</strong> ${currentBuild.result}</p>
                    
                    <p><a href="${env.BUILD_URL}">View Build</a></p>
                    <p><a href="${env.BUILD_URL}testReport/">View Test Results</a></p>
                    <p><a href="${env.BUILD_URL}Test_20Report/">View HTML Report</a></p>
                    
                    <p>Console output is attached.</p>
                """,
                to: "${GIT_COMMIT_EMAIL}",
                mimeType: 'text/html',
                attachLog: true
            )
        }
        
        success {
            echo '✅ Tests passed successfully!'
        }
        
        failure {
            echo '❌ Tests failed!'
        }
        
        cleanup {
            echo 'Cleaning up Docker images...'
            sh 'docker rmi ${DOCKER_IMAGE}:${BUILD_NUMBER} || true'
        }
    }
}