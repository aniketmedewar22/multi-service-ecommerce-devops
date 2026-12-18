pipeline {
    agent any

    environment {
        DOCKER_USER = "tumche-dockerhub-username"
        IMAGE_TAG = "${BUILD_NUMBER}"
    }

    stages {
        stage('1. Checkout Code') {
            steps {
                git branch: 'main', url: 'https://github.com'
            }
        }

        stage('2. Build Docker Images') {
            steps {
                script {
                    sh "docker build -t ${DOCKER_USER}/nexamart-frontend:${IMAGE_TAG} ./frontend"
                    sh "docker build -t ${DOCKER_USER}/nexamart-product:${IMAGE_TAG} ./product-service"
                    sh "docker build -t ${DOCKER_USER}/nexamart-booking:${IMAGE_TAG} ./booking-service"
                    sh "docker build -t ${DOCKER_USER}/nexamart-order:${IMAGE_TAG} ./order-service"
                }
            }
        }

        stage('3. Push Images to Docker Hub') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'USER', passwordVariable: 'PASS')]) {
                    sh "echo ${PASS} | docker login -u ${USER} --password-stdin"
                    sh "docker push ${DOCKER_USER}/nexamart-frontend:${IMAGE_TAG}"
                    sh "docker push ${DOCKER_USER}/nexamart-product:${IMAGE_TAG}"
                    sh "docker push ${DOCKER_USER}/nexamart-booking:${IMAGE_TAG}"
                    sh "docker push ${DOCKER_USER}/nexamart-order:${IMAGE_TAG}"
                }
            }
        }

        stage('4. Deploy Application') {
            steps {
                sh "docker-compose down"
                sh "docker-compose up -d --build"
            }
        }
    }

    post {
        success {
            echo "Pipeline Succeeded! NexaMart v${BUILD_NUMBER} is live."
        }
        failure {
            echo "Pipeline Failed! Check console logs."
        }
    }
}
