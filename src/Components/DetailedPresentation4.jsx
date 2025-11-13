import React, { useState, useEffect, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Maximize2,
  Minimize2,
  Grid,
  Code,
  Brain,
  Cloud,
  Rocket,
  Database,
  Globe,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Super Presentation Component
 * - Replace / add slides inside `slides` array below
 * - Works with Tailwind CSS
 */

const DetailedPresentation4 = () => {
  // ---------- STATE ----------
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSpeakerNotes, setIsSpeakerNotes] = useState(false);
  const [direction, setDirection] = useState(1); // 1 -> forward, -1 -> back
  const [introDone, setIntroDone] = useState(false);

  const containerRef = useRef(null);
  const touchStartX = useRef(0);
  const AUTOPLAY_MS = 5000;

  // ---------- SAMPLES / SLIDES ----------
  // Replace, remove or extend these slides with your own content
  const slides = [
    {
      title: "Full Stack Development with AI Integration",
      subtitle: "Building the Future of Web Applications",
      icon: Brain,
      content: (
        <div className="space-y-4">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-3">Course Overview</h3>
            <ul className="space-y-2 text-gray-700">
              <li>
                • Master modern full stack technologies (Python, Node.js, Java)
              </li>
              <li>
                • Integrate cutting-edge AI capabilities into applications
              </li>
              <li>• Explore emerging technologies and career opportunities</li>
              <li>• Build real-world AI-powered projects</li>
            </ul>
          </div>
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-3">Why This Matters</h3>
            <p className="text-gray-700">
              The convergence of full stack development and AI is creating
              unprecedented opportunities. Companies need developers who can
              build end-to-end applications with intelligent features.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "What is Full Stack Development?",
      subtitle: "The Complete Picture",
      icon: Code,
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-bold text-lg mb-2">Frontend</h4>
              <p className="text-sm text-gray-700 mb-2">
                What users see and interact with
              </p>
              <ul className="text-sm space-y-1">
                <li>• React: Component-based UI</li>
                <li>• Angular: Enterprise framework</li>
                <li>• Vue: Progressive framework</li>
                <li>• HTML/CSS/JavaScript</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-bold text-lg mb-2">Backend</h4>
              <p className="text-sm text-gray-700 mb-2">
                Server-side logic and APIs
              </p>
              <ul className="text-sm space-y-1">
                <li>• Python: Django, Flask, FastAPI</li>
                <li>• Node.js: Express, Nest.js</li>
                <li>• Java: Spring Boot</li>
                <li>• RESTful APIs, GraphQL</li>
              </ul>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-bold text-lg mb-2">Database</h4>
              <p className="text-sm text-gray-700 mb-2">
                Data storage and management
              </p>
              <ul className="text-sm space-y-1">
                <li>• SQL: PostgreSQL, MySQL</li>
                <li>• NoSQL: MongoDB, Redis</li>
                <li>• Vector DBs: Pinecone, Weaviate</li>
                <li>• Cloud: AWS RDS, Firebase</li>
              </ul>
            </div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">
              🚀 Mini Project: Simple Full Stack App
            </h4>
            <p className="text-sm text-gray-700">
              Build a task manager with React frontend, Node.js/Express backend,
              and MongoDB. Features: CRUD operations, user authentication,
              responsive design.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Full Stack with Python",
      subtitle: "The AI-Friendly Stack",
      icon: Code,
      content: (
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-3">
              Python Frameworks Comparison
            </h4>
            <div className="space-y-3">
              <div>
                <p className="font-semibold">Django - "Batteries Included"</p>
                <p className="text-sm text-gray-700">
                  Full-featured framework with ORM, admin panel, authentication.
                  Best for: Complex applications, rapid development.
                </p>
              </div>
              <div>
                <p className="font-semibold">Flask - "Microframework"</p>
                <p className="text-sm text-gray-700">
                  Lightweight and flexible. Best for: APIs, small to medium
                  projects, learning.
                </p>
              </div>
              <div>
                <p className="font-semibold">FastAPI - "Modern & Fast"</p>
                <p className="text-sm text-gray-700">
                  Async support, automatic API docs, type hints. Best for:
                  High-performance APIs, AI model serving.
                </p>
              </div>
            </div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">AI/ML Integration</h4>
            <ul className="text-sm space-y-1">
              <li>• TensorFlow/Keras: Deep learning models</li>
              <li>• PyTorch: Research and production AI</li>
              <li>• scikit-learn: Traditional ML algorithms</li>
              <li>• Hugging Face: Pre-trained transformers</li>
            </ul>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">
              🎯 Project: AI-Powered Blog Platform
            </h4>
            <p className="text-sm text-gray-700">
              FastAPI backend with content summarization using transformers,
              sentiment analysis on comments, automatic tag generation, and
              PostgreSQL database.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Full Stack with Node.js",
      subtitle: "JavaScript Everywhere",
      icon: Globe,
      content: (
        <div className="space-y-4">
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-3">Node.js Ecosystem</h4>
            <div className="space-y-3">
              <div>
                <p className="font-semibold">Express.js</p>
                <p className="text-sm text-gray-700">
                  Minimalist web framework. Perfect for RESTful APIs, middleware
                  support, massive ecosystem.
                </p>
              </div>
              <div>
                <p className="font-semibold">Nest.js</p>
                <p className="text-sm text-gray-700">
                  TypeScript-first framework inspired by Angular. Built-in
                  dependency injection, modular architecture, enterprise-ready.
                </p>
              </div>
              <div>
                <p className="font-semibold">Socket.io</p>
                <p className="text-sm text-gray-700">
                  Real-time bidirectional communication. Use cases: Chat apps,
                  live notifications, collaborative tools.
                </p>
              </div>
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">AI Integration Strategy</h4>
            <p className="text-sm text-gray-700 mb-2">
              Node.js handles web requests, Python microservices handle AI
              processing:
            </p>
            <ul className="text-sm space-y-1">
              <li>• API Gateway pattern with Express</li>
              <li>• Message queues (RabbitMQ, Redis)</li>
              <li>• Python services via REST/gRPC</li>
              <li>• WebSockets for real-time AI responses</li>
            </ul>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">
              🎯 Project: Real-Time AI Chat Application
            </h4>
            <p className="text-sm text-gray-700">
              Socket.io for messaging, Express.js gateway, Python microservice
              for AI responses using GPT, MongoDB for chat history.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Full Stack with Java",
      subtitle: "Enterprise-Grade Development",
      icon: Database,
      content: (
        <div className="space-y-4">
          <div className="bg-orange-50 p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-3">Spring Boot Ecosystem</h4>
            <p className="text-sm text-gray-700 mb-2">
              Comprehensive framework for production-ready applications
            </p>
            <ul className="text-sm space-y-1">
              <li>• Spring Data: Database abstraction layer</li>
              <li>• Spring Security: Authentication & authorization</li>
              <li>• Spring Cloud: Microservices architecture</li>
              <li>• Spring Boot Actuator: Monitoring & metrics</li>
            </ul>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">Why Java for Enterprise?</h4>
            <ul className="text-sm space-y-1">
              <li>• Strong typing and compile-time safety</li>
              <li>• Excellent performance and scalability</li>
              <li>• Mature ecosystem and libraries</li>
              <li>• Wide adoption in financial, healthcare sectors</li>
            </ul>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">AI Platform Integration</h4>
            <p className="text-sm text-gray-700">
              Connect to: AWS SageMaker, Google AI Platform, Azure ML,
              TensorFlow Serving via REST APIs
            </p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">
              🎯 Project: Enterprise Document Processing System
            </h4>
            <p className="text-sm text-gray-700">
              Spring Boot backend, OCR integration, AI-based document
              classification, PostgreSQL storage, role-based access control.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "AI Integration in Full Stack - Text & NLP",
      subtitle: "Language Understanding",
      icon: Brain,
      content: (
        <div className="space-y-4">
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-3">
              Text Generation & Chatbots
            </h4>
            <ul className="text-sm space-y-2">
              <li>
                <span className="font-semibold">OpenAI GPT:</span> Content
                creation, conversational AI
              </li>
              <li>
                <span className="font-semibold">LangChain:</span> Building AI
                workflows and chains
              </li>
              <li>
                <span className="font-semibold">Rasa:</span> Custom chatbot
                frameworks
              </li>
              <li>
                <span className="font-semibold">
                  Retrieval Augmented Generation (RAG):
                </span>{" "}
                Context-aware responses
              </li>
            </ul>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">Natural Language Processing</h4>
            <ul className="text-sm space-y-1">
              <li>• Sentiment Analysis: Customer feedback analysis</li>
              <li>• Named Entity Recognition: Extract key information</li>
              <li>• Text Classification: Categorize documents</li>
              <li>• Language Translation: Multi-lingual support</li>
              <li>• Text Summarization: Condense long content</li>
            </ul>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">
              🎯 Project: Customer Support AI Assistant
            </h4>
            <p className="text-sm text-gray-700">
              React chat UI, FastAPI backend, RAG with vector database
              (Pinecone), sentiment tracking, ticket auto-categorization,
              multi-language support.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "AI Integration - Vision & Speech",
      subtitle: "Multimedia AI Capabilities",
      icon: Brain,
      content: (
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-3">Image & Video Processing</h4>
            <ul className="text-sm space-y-2">
              <li>
                <span className="font-semibold">Object Detection:</span> YOLO,
                Faster R-CNN for real-time detection
              </li>
              <li>
                <span className="font-semibold">Image Classification:</span>{" "}
                ResNet, EfficientNet, Vision Transformers
              </li>
              <li>
                <span className="font-semibold">Face Recognition:</span>{" "}
                FaceNet, DeepFace for authentication
              </li>
              <li>
                <span className="font-semibold">Image Generation:</span> Stable
                Diffusion, DALL-E integration
              </li>
              <li>
                <span className="font-semibold">Video Analysis:</span> Action
                recognition, scene detection
              </li>
            </ul>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">Speech & Audio AI</h4>
            <ul className="text-sm space-y-1">
              <li>• Speech-to-Text: Whisper, Google Speech API</li>
              <li>• Text-to-Speech: ElevenLabs, Amazon Polly</li>
              <li>• Voice Cloning: Real-time voice synthesis</li>
              <li>• Audio Classification: Sound recognition</li>
            </ul>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">
              🎯 Project 1: Smart Security System
            </h4>
            <p className="text-sm text-gray-700">
              Real-time video feed, face recognition, object detection alerts,
              dashboard with React, Flask backend with OpenCV.
            </p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">
              🎯 Project 2: Voice-Controlled Assistant
            </h4>
            <p className="text-sm text-gray-700">
              Speech-to-text with Whisper, command processing, text-to-speech
              responses, task automation, web interface.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "AI-Powered Automation",
      subtitle: "Intelligent Workflows",
      icon: Rocket,
      content: (
        <div className="space-y-4">
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-3">Automation Use Cases</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <p className="font-semibold text-sm">Data Processing</p>
                <p className="text-xs text-gray-700">
                  Automated ETL, data cleaning, anomaly detection
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm">Content Generation</p>
                <p className="text-xs text-gray-700">
                  Blog posts, social media, email campaigns
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm">Code Generation</p>
                <p className="text-xs text-gray-700">
                  Boilerplate code, test cases, documentation
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm">Report Generation</p>
                <p className="text-xs text-gray-700">
                  Automated insights, data visualization, dashboards
                </p>
              </div>
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">Tools & Technologies</h4>
            <ul className="text-sm space-y-1">
              <li>• Celery: Distributed task queues (Python)</li>
              <li>• Apache Airflow: Workflow orchestration</li>
              <li>• n8n / Zapier: No-code automation</li>
              <li>• RPA Tools: UiPath, Automation Anywhere</li>
            </ul>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">
              🎯 Project: AI-Powered Email Assistant
            </h4>
            <p className="text-sm text-gray-700">
              Auto-categorize emails, generate smart replies, schedule
              follow-ups, sentiment analysis, priority inbox, Django backend
              with Celery.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Emerging Technologies - AI & ML",
      subtitle: "The Intelligence Revolution",
      icon: Brain,
      content: (
        <div className="space-y-4">
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-3">
              AI & Machine Learning Trends
            </h4>
            <ul className="text-sm space-y-2">
              <li>
                <span className="font-semibold">
                  Large Language Models (LLMs):
                </span>{" "}
                GPT-4, Claude, Llama - transforming human-computer interaction
              </li>
              <li>
                <span className="font-semibold">Generative AI:</span> Content
                creation, code generation, design assistance
              </li>
              <li>
                <span className="font-semibold">Multimodal AI:</span> Models
                that understand text, images, audio simultaneously
              </li>
              <li>
                <span className="font-semibold">Edge AI:</span> Running AI
                models on devices for privacy and speed
              </li>
              <li>
                <span className="font-semibold">AutoML:</span> Automated machine
                learning for faster model development
              </li>
            </ul>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">Impact on Industries</h4>
            <p className="text-sm text-gray-700">
              Healthcare diagnostics, financial fraud detection, autonomous
              vehicles, personalized education, customer service, creative
              industries
            </p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">
              🎯 Proof of Concept: Multi-modal Search Engine
            </h4>
            <p className="text-sm text-gray-700">
              Search with text, images, or voice; CLIP model for image-text
              matching; vector database for similarity search; Next.js frontend
              with FastAPI backend.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Emerging Technologies - Blockchain",
      subtitle: "Decentralized Applications",
      icon: Database,
      content: (
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-3">Blockchain Fundamentals</h4>
            <ul className="text-sm space-y-2">
              <li>
                <span className="font-semibold">Smart Contracts:</span>{" "}
                Self-executing contracts on Ethereum, Solana
              </li>
              <li>
                <span className="font-semibold">
                  DeFi (Decentralized Finance):
                </span>{" "}
                Financial services without intermediaries
              </li>
              <li>
                <span className="font-semibold">NFTs:</span> Digital ownership
                and provenance
              </li>
              <li>
                <span className="font-semibold">DAOs:</span> Decentralized
                autonomous organizations
              </li>
            </ul>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">Full Stack Integration</h4>
            <ul className="text-sm space-y-1">
              <li>• Web3.js / Ethers.js: Blockchain interaction</li>
              <li>• IPFS: Decentralized storage</li>
              <li>• MetaMask integration: Wallet connectivity</li>
              <li>• The Graph: Blockchain data indexing</li>
            </ul>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">🎯 Project: NFT Marketplace</h4>
            <p className="text-sm text-gray-700">
              React frontend with Web3, Solidity smart contracts, IPFS for image
              storage, MetaMask wallet integration, listing and trading
              functionality.
            </p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">
              🎯 POC: AI + Blockchain for Supply Chain
            </h4>
            <p className="text-sm text-gray-700">
              Track products with blockchain, AI-powered quality prediction,
              smart contracts for automated payments, transparent audit trail.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Emerging Technologies - Edge & Quantum",
      subtitle: "Computing at the Frontier",
      icon: Cloud,
      content: (
        <div className="space-y-4">
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-3">Edge Computing</h4>
            <ul className="text-sm space-y-2">
              <li>
                <span className="font-semibold">What:</span> Processing data
                closer to where it's generated
              </li>
              <li>
                <span className="font-semibold">Why:</span> Reduced latency,
                bandwidth savings, privacy
              </li>
              <li>
                <span className="font-semibold">Use Cases:</span> IoT devices,
                real-time analytics, autonomous systems
              </li>
              <li>
                <span className="font-semibold">Technologies:</span> TensorFlow
                Lite, ONNX Runtime, EdgeX Foundry
              </li>
            </ul>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">Quantum Computing (Emerging)</h4>
            <ul className="text-sm space-y-1">
              <li>• Potential for exponential speedup in certain problems</li>
              <li>
                • Applications: Cryptography, drug discovery, optimization
              </li>
              <li>• Frameworks: Qiskit (IBM), Cirq (Google)</li>
              <li>• Still in research phase, but important to understand</li>
            </ul>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">
              🎯 Project: Edge AI Camera System
            </h4>
            <p className="text-sm text-gray-700">
              Raspberry Pi with camera, TensorFlow Lite model for object
              detection, local processing (no cloud), alert system, web
              dashboard for monitoring.
            </p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">
              🎯 POC: Quantum Algorithm Simulation
            </h4>
            <p className="text-sm text-gray-700">
              Use Qiskit to implement a simple quantum algorithm (Grover's
              search), visualize quantum circuits, compare with classical
              approach, web-based simulator.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "AI Job Opportunities",
      subtitle: "Career Paths in AI",
      icon: Rocket,
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-bold mb-2">AI Engineer</h4>
              <p className="text-xs text-gray-700 mb-1">
                Design and deploy AI systems
              </p>
              <p className="text-xs">
                <span className="font-semibold">Skills:</span> Python,
                TensorFlow, model deployment, cloud platforms
              </p>
              <p className="text-xs">
                <span className="font-semibold">Salary:</span> $120k-180k
              </p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-bold mb-2">ML Engineer</h4>
              <p className="text-xs text-gray-700 mb-1">
                Build and optimize ML models
              </p>
              <p className="text-xs">
                <span className="font-semibold">Skills:</span> Statistics,
                algorithms, PyTorch, data pipelines
              </p>
              <p className="text-xs">
                <span className="font-semibold">Salary:</span> $130k-190k
              </p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-bold mb-2">Data Scientist</h4>
              <p className="text-xs text-gray-700 mb-1">
                Analyze data and build predictive models
              </p>
              <p className="text-xs">
                <span className="font-semibold">Skills:</span> Statistics,
                Python/R, SQL, visualization
              </p>
              <p className="text-xs">
                <span className="font-semibold">Salary:</span> $110k-170k
              </p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h4 className="font-bold mb-2">AI Product Manager</h4>
              <p className="text-xs text-gray-700 mb-1">
                Guide AI product strategy
              </p>
              <p className="text-xs">
                <span className="font-semibold">Skills:</span> Technical
                understanding, product sense, communication
              </p>
              <p className="text-xs">
                <span className="font-semibold">Salary:</span> $140k-200k
              </p>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <h4 className="font-bold mb-2">Prompt Engineer</h4>
              <p className="text-xs text-gray-700 mb-1">
                Optimize LLM interactions
              </p>
              <p className="text-xs">
                <span className="font-semibold">Skills:</span> LLMs, prompt
                design, testing, domain knowledge
              </p>
              <p className="text-xs">
                <span className="font-semibold">Salary:</span> $95k-150k
              </p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <h4 className="font-bold mb-2">Automation Engineer</h4>
              <p className="text-xs text-gray-700 mb-1">
                Build intelligent automation systems
              </p>
              <p className="text-xs">
                <span className="font-semibold">Skills:</span> RPA, Python,
                workflow tools, AI integration
              </p>
              <p className="text-xs">
                <span className="font-semibold">Salary:</span> $100k-160k
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Full Stack + AI Job Trends",
      subtitle: "The Hybrid Developer Advantage",
      icon: Rocket,
      content: (
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-3">Market Demand</h4>
            <ul className="text-sm space-y-2">
              <li>
                • <span className="font-semibold">300% increase</span> in
                AI-related full stack positions (2022-2025)
              </li>
              <li>
                • Companies need developers who understand both infrastructure
                and AI
              </li>
              <li>
                • <span className="font-semibold">Salary premium:</span> 25-40%
                higher for AI + Full Stack skills
              </li>
              <li>• Remote opportunities abundant in this hybrid role</li>
            </ul>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">AI-Enabled SaaS Development</h4>
            <p className="text-sm text-gray-700 mb-2">
              The new wave of startups:
            </p>
            <ul className="text-sm space-y-1">
              <li>• AI writing assistants (Jasper, Copy.ai)</li>
              <li>• Code generation tools (GitHub Copilot, Cursor)</li>
              <li>• Design tools (Figma AI, Canva Magic)</li>
              <li>• Analytics platforms with AI insights</li>
            </ul>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">Backend AI Services</h4>
            <p className="text-sm text-gray-700">
              Building APIs that serve AI models, managing model versioning,
              scaling inference, monitoring performance
            </p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">
              Hybrid Roles: AI + Cloud + DevOps
            </h4>
            <p className="text-sm text-gray-700">
              MLOps Engineer, AI Infrastructure Engineer, Full Stack AI
              Developer - combining skills for end-to-end AI product development
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "How to Start Your Journey",
      subtitle: "Practical Roadmap",
      icon: Rocket,
      content: (
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-3">
              Phase 1: Foundation (3-4 months)
            </h4>
            <ul className="text-sm space-y-1">
              <li>
                • Learn one full stack framework (recommend: React + FastAPI or
                MERN)
              </li>
              <li>• Master Git, GitHub, and version control</li>
              <li>• Build 2-3 basic CRUD applications</li>
              <li>• Learn SQL and NoSQL databases</li>
              <li>• Understand RESTful API design</li>
            </ul>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold mb-3">
              Phase 2: AI Integration (3-4 months)
            </h4>
            <ul className="text-sm space-y-1">
              <li>• Python for AI: NumPy, Pandas, scikit-learn</li>
              <li>• Start with pre-trained models (Hugging Face)</li>
              <li>• Learn LangChain for LLM applications</li>
              <li>• Integrate OpenAI or open-source LLMs</li>
              <li>• Build 2-3 AI-powered features</li>
            </ul>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold mb-3">
              Phase 3: Deployment & DevOps (2-3 months)
            </h4>
            <ul className="text-sm space-y-1">
              <li>• Learn Docker and containerization</li>
              <li>• Deploy to AWS, Azure, or GCP</li>
              <li>• Set up CI/CD pipelines (GitHub Actions)</li>
              <li>• Monitor applications (Prometheus, Grafana)</li>
              <li>• Understand cloud AI services</li>
            </ul>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">
              Phase 4: Portfolio & Job Search (Ongoing)
            </h4>
            <p className="text-sm text-gray-700">
              Build 3-5 impressive projects, contribute to open source, write
              technical blogs, network on LinkedIn, prepare for technical
              interviews
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Building Your Portfolio",
      subtitle: "Projects That Get You Hired",
      icon: Code,
      content: (
        <div className="space-y-4">
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-3">
              Essential Portfolio Projects
            </h4>
            <div className="space-y-3">
              <div>
                <p className="font-semibold text-sm">
                  1. AI-Powered SaaS Application
                </p>
                <p className="text-xs text-gray-700">
                  Example: Content generation tool, image editor, or
                  productivity app. Shows: Full stack skills, AI integration,
                  user authentication, payment processing.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm">
                  2. Real-Time Application
                </p>
                <p className="text-xs text-gray-700">
                  Example: Collaborative whiteboard, chat app, or live
                  dashboard. Shows: WebSocket handling, state management,
                  scalability.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm">
                  3. Data-Intensive Application
                </p>
                <p className="text-xs text-gray-700">
                  Example: Analytics platform, recommendation system. Shows:
                  Database optimization, data processing, visualization.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm">
                  4. Mobile-Responsive Web App
                </p>
                <p className="text-xs text-gray-700">
                  Example: E-commerce site, booking system. Shows: Responsive
                  design, payment integration, complex workflows.
                </p>
              </div>
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">Portfolio Best Practices</h4>
            <ul className="text-sm space-y-1">
              <li>• Deploy all projects with live demos</li>
              <li>• Write comprehensive README files</li>
              <li>• Include architecture diagrams</li>
              <li>• Document API endpoints</li>
              <li>• Add video walkthroughs</li>
              <li>• Clean, well-commented code</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: "Cloud Deployment Strategies",
      subtitle: "Taking Your Apps Live",
      icon: Cloud,
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-orange-50 p-4 rounded-lg">
              <h4 className="font-bold mb-2">AWS</h4>
              <p className="text-xs text-gray-700 mb-2">Amazon Web Services</p>
              <ul className="text-xs space-y-1">
                <li>• EC2: Virtual servers</li>
                <li>• S3: Object storage</li>
                <li>• RDS: Managed databases</li>
                <li>• Lambda: Serverless</li>
                <li>• SageMaker: ML models</li>
                <li>• ECS/EKS: Containers</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-bold mb-2">Azure</h4>
              <p className="text-xs text-gray-700 mb-2">Microsoft Azure</p>
              <ul className="text-xs space-y-1">
                <li>• App Service: Web apps</li>
                <li>• Cosmos DB: NoSQL</li>
                <li>• Azure ML: AI/ML platform</li>
                <li>• Functions: Serverless</li>
                <li>• Cognitive Services: Pre-built AI</li>
                <li>• AKS: Kubernetes</li>
              </ul>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-bold mb-2">GCP</h4>
              <p className="text-xs text-gray-700 mb-2">
                Google Cloud Platform
              </p>
              <ul className="text-xs space-y-1">
                <li>• App Engine: PaaS</li>
                <li>• Cloud Run: Containers</li>
                <li>• Firestore: NoSQL</li>
                <li>• Vertex AI: ML platform</li>
                <li>• Cloud Functions: Serverless</li>
                <li>• GKE: Kubernetes</li>
              </ul>
            </div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">
              Alternative Platforms (For Beginners)
            </h4>
            <p className="text-sm text-gray-700">
              Vercel (Next.js), Netlify (React), Render (Full stack), Railway
              (Databases), Hugging Face Spaces (AI models)
            </p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">🎯 Deployment Project</h4>
            <p className="text-sm text-gray-700">
              Deploy a full stack AI app: Frontend on Vercel, Backend on AWS
              EC2, Database on RDS, AI model on SageMaker. Set up CI/CD with
              GitHub Actions.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "DevOps & MLOps Essentials",
      subtitle: "Production-Ready AI Systems",
      icon: Cloud,
      content: (
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-3">DevOps Core Concepts</h4>
            <ul className="text-sm space-y-2">
              <li>
                <span className="font-semibold">Containerization:</span> Docker
                for consistent environments
              </li>
              <li>
                <span className="font-semibold">Orchestration:</span> Kubernetes
                for managing containers at scale
              </li>
              <li>
                <span className="font-semibold">CI/CD:</span> Automated testing
                and deployment pipelines
              </li>
              <li>
                <span className="font-semibold">Infrastructure as Code:</span>{" "}
                Terraform, CloudFormation
              </li>
              <li>
                <span className="font-semibold">Monitoring:</span> Logging,
                metrics, alerting
              </li>
            </ul>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">MLOps: DevOps for AI</h4>
            <ul className="text-sm space-y-1">
              <li>• Model versioning (DVC, MLflow)</li>
              <li>• Experiment tracking and reproducibility</li>
              <li>• Model serving and APIs (TensorFlow Serving, TorchServe)</li>
              <li>• A/B testing for models</li>
              <li>• Model monitoring and drift detection</li>
              <li>• Automated retraining pipelines</li>
            </ul>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">🎯 MLOps Pipeline Project</h4>
            <p className="text-sm text-gray-700">
              Build end-to-end pipeline: Data ingestion, model training with
              MLflow tracking, containerized model serving, monitoring
              dashboard, automated retraining on data drift.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Learning Resources",
      subtitle: "Your Learning Toolkit",
      icon: Code,
      content: (
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-3">Online Courses</h4>
            <ul className="text-sm space-y-1">
              <li>
                • <span className="font-semibold">Full Stack:</span> Udemy,
                freeCodeCamp, The Odin Project
              </li>
              <li>
                • <span className="font-semibold">AI/ML:</span> Coursera (Andrew
                Ng), Fast.ai, DeepLearning.AI
              </li>
              <li>
                • <span className="font-semibold">Cloud:</span> AWS Educate,
                Azure Learn, GCP Skills Boost
              </li>
              <li>
                • <span className="font-semibold">LLMs:</span> LangChain
                courses, OpenAI Cookbook
              </li>
            </ul>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">Documentation & Tutorials</h4>
            <ul className="text-sm space-y-1">
              <li>• Official docs: React, FastAPI, Django</li>
              <li>• Hugging Face Hub: Models and datasets</li>
              <li>• GitHub repos: Awesome-AI, Project-Based-Learning</li>
              <li>• YouTube: Fireship, Traversy Media, sentdex</li>
            </ul>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">Practice Platforms</h4>
            <ul className="text-sm space-y-1">
              <li>• LeetCode, HackerRank: Coding challenges</li>
              <li>• Kaggle: Data science competitions</li>
              <li>• Frontend Mentor: UI challenges</li>
              <li>• DevChallenges: Full stack projects</li>
            </ul>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">Community</h4>
            <p className="text-sm text-gray-700">
              Join: Dev.to, Reddit (r/webdev, r/MachineLearning), Discord
              servers, local meetups, hackathons
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Sample Project Ideas - Beginner",
      subtitle: "Start Building Today",
      icon: Code,
      content: (
        <div className="space-y-3">
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="font-bold text-sm mb-1">1. AI Text Summarizer</p>
            <p className="text-xs text-gray-700 mb-1">
              Tech: React, FastAPI, Hugging Face transformers
            </p>
            <p className="text-xs">
              Paste long text, get concise summary. Add features: multiple
              summary lengths, keyword extraction.
            </p>
          </div>
          <div className="bg-purple-50 p-3 rounded-lg">
            <p className="font-bold text-sm mb-1">2. Smart Todo List</p>
            <p className="text-xs text-gray-700 mb-1">
              Tech: MERN stack, OpenAI API
            </p>
            <p className="text-xs">
              AI suggests task priorities, estimates time, breaks down complex
              tasks, natural language input.
            </p>
          </div>
          <div className="bg-green-50 p-3 rounded-lg">
            <p className="font-bold text-sm mb-1">3. Image Caption Generator</p>
            <p className="text-xs text-gray-700 mb-1">
              Tech: React, Flask, BLIP or CLIP model
            </p>
            <p className="text-xs">
              Upload image, get AI-generated description. Useful for
              accessibility, SEO.
            </p>
          </div>
          <div className="bg-yellow-50 p-3 rounded-lg">
            <p className="font-bold text-sm mb-1">
              4. Sentiment Analysis Dashboard
            </p>
            <p className="text-xs text-gray-700 mb-1">
              Tech: Vue.js, Django, TextBlob/VADER
            </p>
            <p className="text-xs">
              Analyze social media posts or reviews, visualize sentiment trends
              over time.
            </p>
          </div>
          <div className="bg-orange-50 p-3 rounded-lg">
            <p className="font-bold text-sm mb-1">
              5. Code Snippet Manager with AI
            </p>
            <p className="text-xs text-gray-700 mb-1">
              Tech: Next.js, Supabase, OpenAI
            </p>
            <p className="text-xs">
              Save code snippets, AI explains code, suggests improvements,
              generates documentation.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Sample Project Ideas - Intermediate",
      subtitle: "Level Up Your Skills",
      icon: Rocket,
      content: (
        <div className="space-y-3">
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="font-bold text-sm mb-1">1. AI-Powered Job Board</p>
            <p className="text-xs text-gray-700 mb-1">
              Tech: React, Node.js, PostgreSQL, LLM
            </p>
            <p className="text-xs">
              Match candidates to jobs using embeddings, AI-generated cover
              letters, resume analysis, interview prep chatbot.
            </p>
          </div>
          <div className="bg-purple-50 p-3 rounded-lg">
            <p className="font-bold text-sm mb-1">
              2. Real-time Language Translator Chat
            </p>
            <p className="text-xs text-gray-700 mb-1">
              Tech: React, Socket.io, FastAPI, Translation APIs
            </p>
            <p className="text-xs">
              Chat in different languages, real-time translation, voice
              input/output, conversation history.
            </p>
          </div>
          <div className="bg-green-50 p-3 rounded-lg">
            <p className="font-bold text-sm mb-1">
              3. AI Content Management System
            </p>
            <p className="text-xs text-gray-700 mb-1">
              Tech: Next.js, Prisma, OpenAI, Stripe
            </p>
            <p className="text-xs">
              Blog platform with AI writing assistant, SEO optimization, image
              generation, automated social posts.
            </p>
          </div>
          <div className="bg-yellow-50 p-3 rounded-lg">
            <p className="font-bold text-sm mb-1">4. Smart Recipe Generator</p>
            <p className="text-xs text-gray-700 mb-1">
              Tech: React, Django, Computer Vision, LLM
            </p>
            <p className="text-xs">
              Take photo of ingredients, get recipe suggestions, dietary
              restrictions, cooking instructions, nutrition facts.
            </p>
          </div>
          <div className="bg-orange-50 p-3 rounded-lg">
            <p className="font-bold text-sm mb-1">
              5. AI-Driven E-learning Platform
            </p>
            <p className="text-xs text-gray-700 mb-1">
              Tech: Vue.js, FastAPI, PostgreSQL, AI tutor
            </p>
            <p className="text-xs">
              Personalized learning paths, AI tutor for questions, progress
              tracking, adaptive quizzes.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Sample Project Ideas - Advanced",
      subtitle: "Portfolio Standouts",
      icon: Brain,
      content: (
        <div className="space-y-3">
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="font-bold text-sm mb-1">
              1. Multi-tenant AI Analytics Platform
            </p>
            <p className="text-xs text-gray-700 mb-1">
              Tech: React, Microservices, Kubernetes, Time-series DB
            </p>
            <p className="text-xs">
              Business intelligence tool with AI insights, anomaly detection,
              predictive analytics, custom dashboards, role-based access.
            </p>
          </div>
          <div className="bg-purple-50 p-3 rounded-lg">
            <p className="font-bold text-sm mb-1">2. AI Video Interviewer</p>
            <p className="text-xs text-gray-700 mb-1">
              Tech: React, WebRTC, FastAPI, Speech/Video AI
            </p>
            <p className="text-xs">
              Conduct video interviews, analyze responses, facial expression
              analysis, speech patterns, generate candidate reports.
            </p>
          </div>
          <div className="bg-green-50 p-3 rounded-lg">
            <p className="font-bold text-sm mb-1">
              3. Collaborative AI Design Tool
            </p>
            <p className="text-xs text-gray-700 mb-1">
              Tech: Next.js, WebSocket, Python, Stable Diffusion
            </p>
            <p className="text-xs">
              Real-time collaborative canvas, AI image generation, style
              transfer, background removal, vector export.
            </p>
          </div>
          <div className="bg-yellow-50 p-3 rounded-lg">
            <p className="font-bold text-sm mb-1">
              4. Healthcare Symptom Checker
            </p>
            <p className="text-xs text-gray-700 mb-1">
              Tech: React Native, Spring Boot, Medical NLP, FHIR
            </p>
            <p className="text-xs">
              Symptom analysis, possible diagnoses, doctor recommendations,
              appointment booking, HIPAA compliance, medical records
              integration.
            </p>
          </div>
          <div className="bg-orange-50 p-3 rounded-lg">
            <p className="font-bold text-sm mb-1">
              5. Autonomous Trading Bot Dashboard
            </p>
            <p className="text-xs text-gray-700 mb-1">
              Tech: React, Python, RL models, WebSocket, Time-series
            </p>
            <p className="text-xs">
              Real-time market data, AI trading strategies, backtesting, risk
              management, performance analytics, paper trading mode.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Common Challenges & Solutions",
      subtitle: "Overcoming Obstacles",
      icon: Rocket,
      content: (
        <div className="space-y-4">
          <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
            <h4 className="font-bold mb-2">Challenge: "Too Much to Learn"</h4>
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Solution:</span> Focus on one
              stack first (e.g., React + FastAPI). Master fundamentals before
              adding AI. Learn breadth-first, then depth-first.
            </p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
            <h4 className="font-bold mb-2">
              Challenge: "AI Models Are Expensive"
            </h4>
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Solution:</span> Start with
              open-source models (Llama, Mistral). Use free tiers (OpenAI gives
              $5 credit). Hugging Face has free inference API.
            </p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
            <h4 className="font-bold mb-2">
              Challenge: "Deployment is Complex"
            </h4>
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Solution:</span> Start with simple
              platforms (Vercel, Render). Learn Docker basics. Use managed
              services initially. Graduate to advanced orchestration later.
            </p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
            <h4 className="font-bold mb-2">Challenge: "No AI/ML Background"</h4>
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Solution:</span> You don't need a
              PhD! Start with pre-trained models and APIs. Learn by building.
              Theory comes naturally with practice.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Industry Insights & Trends",
      subtitle: "Staying Ahead",
      icon: Brain,
      content: (
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-3">2025-2026 Trends</h4>
            <ul className="text-sm space-y-2">
              <li>
                • <span className="font-semibold">Agentic AI:</span> AI systems
                that can take actions autonomously
              </li>
              <li>
                • <span className="font-semibold">Multimodal Everything:</span>{" "}
                Apps that seamlessly handle text, images, audio, video
              </li>
              <li>
                • <span className="font-semibold">On-Device AI:</span>{" "}
                Privacy-first, running models locally
              </li>
              <li>
                • <span className="font-semibold">AI Agents as Teammates:</span>{" "}
                Code assistants, design partners, research helpers
              </li>
              <li>
                •{" "}
                <span className="font-semibold">Personalization at Scale:</span>{" "}
                Every user gets a unique experience
              </li>
            </ul>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">Company Adoption Patterns</h4>
            <p className="text-sm text-gray-700 mb-2">
              Startups: AI-first from day one. Mid-size: Retrofitting AI
              features. Enterprise: Pilot programs → full integration. All need
              developers who can implement AI.
            </p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">Skills Companies Are Hiring For</h4>
            <p className="text-sm text-gray-700">
              LangChain expertise, vector database knowledge, prompt
              engineering, RAG implementation, model fine-tuning, AI ethics
              understanding
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Success Stories & Inspiration",
      subtitle: "What's Possible",
      icon: Rocket,
      content: (
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">🚀 Self-Taught Developer Success</h4>
            <p className="text-sm text-gray-700">
              Many successful AI developers are self-taught. Built portfolio
              projects → landed first job → now leading AI teams. Timeline: 6-12
              months of focused learning.
            </p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">
              💡 Side Projects That Became Startups
            </h4>
            <p className="text-sm text-gray-700">
              Simple AI tools built as portfolio pieces attracted users → turned
              into businesses. Examples: AI writing tools, code generators,
              design assistants.
            </p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">🌟 Career Transitions</h4>
            <p className="text-sm text-gray-700">
              Bootcamp grads, career switchers, traditional developers → all
              successfully transitioned to AI-focused full stack roles by
              building projects and demonstrating skills.
            </p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2">Key Takeaway</h4>
            <p className="text-sm font-semibold text-gray-800">
              You don't need permission to start. You don't need a degree. You
              need projects, persistence, and passion. The tools are available.
              The opportunities are real. Start building today.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Conclusion & Next Steps",
      subtitle: "Your Journey Starts Now",
      icon: Rocket,
      content: (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-3">Key Takeaways</h3>
            <ul className="space-y-2 text-gray-700">
              <li>
                ✓ Full Stack + AI = Future-ready career path with 25-40% salary
                premium
              </li>
              <li>
                ✓ Start with one framework, add AI gradually using pre-trained
                models
              </li>
              <li>
                ✓ Build 3-5 portfolio projects showcasing end-to-end
                capabilities
              </li>
              <li>✓ Deploy your projects - live demos beat code on GitHub</li>
              <li>
                ✓ Emerging technologies (Edge AI, Quantum) offer early mover
                advantage
              </li>
            </ul>
          </div>
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-3">
              Your Action Plan (Next 30 Days)
            </h3>
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-semibold">Week 1:</span> Choose your
                stack, set up development environment, start first tutorial
              </p>
              <p>
                <span className="font-semibold">Week 2:</span> Build a simple
                full stack app (todo, blog, or calculator)
              </p>
              <p>
                <span className="font-semibold">Week 3:</span> Integrate one AI
                feature (text generation, sentiment analysis, or image
                recognition)
              </p>
              <p>
                <span className="font-semibold">Week 4:</span> Deploy your first
                AI-powered app, share on LinkedIn, start project #2
              </p>
            </div>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-3">Remember</h3>
            <p className="text-gray-700 italic">
              "The best time to start was yesterday. The second best time is
              now. Every expert was once a beginner. Your first project won't be
              perfect, and that's okay. Build, learn, iterate, repeat. The AI
              revolution needs builders like you."
            </p>
          </div>
          <div className="text-center mt-6">
            <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Start Building Your AI-Powered Future Today! 🚀
            </p>
          </div>
        </div>
      ),
    },
  ];

  // ---------- FUNCTIONS (declared before useEffects) ----------
  function nextSlide() {
    setDirection(1);
    setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
  }

  function prevSlide() {
    setDirection(-1);
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }

  function togglePlay() {
    setIsPlaying((p) => !p);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }

  function toggleSpeakerNotes() {
    setIsSpeakerNotes((p) => !p);
  }

  function handleTouchStart(e) {
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e) {
    const end = e.changedTouches[0].clientX;
    const delta = touchStartX.current - end;
    if (delta > 50) nextSlide();
    if (delta < -50) prevSlide();
  }

  // ---------- AUTO-PLAY ----------
  useEffect(() => {
    if (!isPlaying) return undefined;
    const id = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setDirection(1);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [isPlaying]); // depend only on isPlaying to let currentSlide update naturally

  // ---------- KEYBOARD ----------
  useEffect(() => {
    const handler = (e) => {
      // space toggles play/pause
      if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        nextSlide();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
      }
      if (e.key === "f" || e.key === "F") {
        toggleFullscreen();
      }
      if (e.key === "n" || e.key === "N") {
        toggleSpeakerNotes();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []); // functions are hoisted/declarations exist above

  // ---------- INTRO ----------
  useEffect(() => {
    const t = setTimeout(() => setIntroDone(true), 400);
    return () => clearTimeout(t);
  }, []);

  // ---------- MOTION VARIANTS ----------
  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  // ---------- SEEK BAR CLICK ----------
  const onSeekClick = (e) => {
    const bar = e.currentTarget;
    const rect = bar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    const idx = Math.floor(percentage * slides.length);
    setCurrentSlide(idx);
  };

  // ---------- RENDER ----------
  const progressPercent = ((currentSlide + 1) / slides.length) * 100;

  return (
    <div
      ref={containerRef}
      className={`min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 ${
        isFullscreen ? "p-0" : ""
      }`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="max-w-6xl mx-auto">
        {/* PROGRESS / TIMELINE (click to seek) */}
        <div
          onClick={onSeekClick}
          className="w-full mb-4 cursor-pointer select-none"
          role="button"
          aria-label="Seek timeline"
        >
          <div className="w-full bg-gray-200 h-2 rounded-full relative">
            <div
              className="absolute top-0 left-0 h-2 bg-blue-600 rounded-full transition-all"
              style={{ width: `${progressPercent}%` }}
            />
            {/* draggable-style handle */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-blue-700 rounded-full shadow-lg transition-all"
              style={{ left: `calc(${progressPercent}% - 8px)` }}
            />
          </div>
        </div>

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: introDone ? 1 : 0, y: 0 }}
          transition={{ duration: 0.45 }}
          className="bg-white rounded-lg shadow p-6 mb-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                {slides[currentSlide]?.title}
              </h1>
              <p className="text-gray-600">{slides[currentSlide]?.subtitle}</p>
            </div>

            <div className="flex items-center gap-3">
              {/* NOTES BUTTON */}
              <button
                onClick={toggleSpeakerNotes}
                className="px-3 py-2 bg-purple-600 text-white rounded-md text-sm hover:bg-purple-700"
              >
                Notes
              </button>

              {/* PLAY / PAUSE (floating icon also present) */}
              <button
                onClick={togglePlay}
                className="px-3 py-2 bg-green-600 text-white rounded-md text-sm hover:bg-green-700"
                aria-label="Toggle play"
              >
                {isPlaying ? "Pause" : "Play"}
              </button>

              {/* FULLSCREEN */}
              <button
                onClick={toggleFullscreen}
                className="px-3 py-2 bg-gray-800 text-white rounded-md text-sm hover:bg-black"
              >
                {isFullscreen ? (
                  <Minimize2 className="inline w-4 h-4" />
                ) : (
                  <Maximize2 className="inline w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* MAIN SLIDE (animated) */}
        <div className="relative bg-white rounded-lg shadow p-8 min-h-[360px] mb-6 overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentSlide}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45 }}
              className="absolute inset-0 p-6"
            >
              {/* slide content */}
              <div>{slides[currentSlide]?.content}</div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* SPEAKER NOTES */}
        {isSpeakerNotes && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded mb-6"
          >
            <h4 className="font-semibold mb-2">Speaker Notes</h4>
            <p className="text-gray-700">
              {slides[currentSlide]?.notes || "No notes for this slide."}
            </p>
          </motion.div>
        )}

        {/* NAVIGATION BOTTOM - thumbnails and prev/next */}
        <div className="flex items-start gap-6">
          {/* THUMBNAIL MINI MAP */}
          <div className="flex-1 grid grid-cols-3 md:grid-cols-6 gap-3">
            {slides.map((s, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentSlide ? 1 : -1);
                  setCurrentSlide(idx);
                }}
                className={`text-left p-3 bg-white rounded border transition shadow-sm hover:shadow-md ${
                  idx === currentSlide
                    ? "ring-2 ring-blue-500 border-transparent"
                    : "border-gray-200"
                }`}
              >
                <div className="font-semibold text-sm truncate">{s.title}</div>
                <div className="text-xs text-gray-500 truncate">
                  {s.subtitle}
                </div>
              </button>
            ))}
          </div>

          {/* Prev / Next Buttons (inline) */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                prevSlide();
              }}
              disabled={currentSlide === 0}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 disabled:bg-gray-300 text-white rounded shadow"
            >
              <ChevronLeft className="w-4 h-4" /> Prev
            </button>
            <button
              onClick={() => {
                nextSlide();
              }}
              disabled={currentSlide === slides.length - 1}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 disabled:bg-gray-300 text-white rounded shadow"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <p className="text-center mt-4 text-sm text-gray-600">
          Keys: ← → • Space: Play/Pause • F: Fullscreen • N: Notes • Swipe for
          mobile
        </p>
      </div>

      {/* FLOATING ICONS: Play/Pause (bottom-right) */}
      <motion.button
        onClick={togglePlay}
        whileTap={{ scale: 0.9 }}
        animate={{ rotate: isPlaying ? 0 : 180 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-xl bg-green-600 hover:bg-green-700 text-white flex items-center justify-center"
        aria-label="Play or pause"
      >
        {isPlaying ? (
          // Pause icon (two bars)
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10 9v6m4-6v6"
            />
          </svg>
        ) : (
          // Play icon (triangle)
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7 ml-0.5"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </motion.button>

      {/* Floating NEXT & PREV (center-left / center-right) */}
      <motion.button
        onClick={prevSlide}
        whileTap={{ scale: 0.95 }}
        className="fixed left-4 top-1/2 transform -translate-y-1/2 z-50 w-14 h-14 rounded-full shadow-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </motion.button>

      <motion.button
        onClick={() => {
          nextSlide();
        }}
        whileTap={{ scale: 0.95 }}
        className="fixed right-4 top-1/2 transform -translate-y-1/2 z-50 w-14 h-14 rounded-full shadow-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </motion.button>
    </div>
  );
};

export default DetailedPresentation4;
