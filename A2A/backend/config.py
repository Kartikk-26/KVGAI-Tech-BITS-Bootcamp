import os
from dotenv import load_dotenv

load_dotenv()

# LLM Configuration
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
GROQ_MODEL = "llama-3.3-70b-versatile"

# Server Configuration
HOST = os.getenv("HOST", "0.0.0.0")
PORT = int(os.getenv("PORT", 8000))

# Agent Names - Professional A2A Demo
AGENT_GENERAL_NAME = "Atlas"
AGENT_SECRET_NAME = "Cipher"

# Specialist Knowledge Database - Professional Topics
# Cipher is the research/intelligence specialist agent that Atlas delegates to
SECRETS_DATABASE = {
    "ai_trends": {
        "triggers": ["ai trend", "ai trends", "artificial intelligence", "future of ai", "ai 2025", "ai 2026", "latest ai", "latest trend", "it trend", "tech trend", "technology trend"],
        "response": "Key AI trends: 1) Agentic AI systems are becoming mainstream - autonomous agents that can plan, reason, and execute multi-step tasks. 2) Multi-modal models now handle text, image, audio, and video natively. 3) Small Language Models (SLMs) are gaining traction for edge deployment. 4) AI governance and regulation frameworks are being adopted globally, with the EU AI Act leading the way. 5) Retrieval-Augmented Generation (RAG) has matured into production-grade architectures. 6) Agent-to-Agent (A2A) protocols are enabling seamless inter-agent communication across platforms."
    },
    "a2a_protocol": {
        "triggers": ["a2a", "a to a", "agent to agent", "a2a protocol", "a to a protocol", "agent communication", "agent protocol", "agent-to-agent"],
        "response": "The Agent-to-Agent (A2A) protocol enables AI agents to communicate, delegate tasks, and collaborate without human intervention. Key components: 1) Agent Cards - JSON metadata describing agent capabilities and endpoints. 2) Task lifecycle management - agents can create, update, and complete tasks. 3) Streaming support via Server-Sent Events (SSE) for real-time updates. 4) Push notifications for asynchronous task completion. 5) Enterprise-grade security with authentication and authorization. The protocol is designed to be transport-agnostic and works across different AI frameworks and platforms."
    },
    "mcp_protocol": {
        "triggers": ["mcp", "model context protocol", "mcp protocol", "tool protocol", "m c p"],
        "response": "The Model Context Protocol (MCP) is a standardized protocol for connecting AI models to external tools and data sources. Key features: 1) Client-Server architecture with stdio and HTTP transports. 2) Tools - executable functions that models can invoke. 3) Resources - data sources models can read from. 4) Prompts - reusable prompt templates. 5) Sampling - allows servers to request LLM completions. MCP enables AI assistants to interact with databases, APIs, file systems, and other services through a unified interface, making AI integrations modular and interoperable."
    },
    "microservices": {
        "triggers": ["microservice", "microservices", "service architecture", "distributed system", "service mesh", "micro service"],
        "response": "Modern microservices architecture best practices: 1) Domain-Driven Design (DDD) for service boundaries. 2) Event-driven communication using message brokers like Kafka or RabbitMQ. 3) Service mesh (Istio/Linkerd) for traffic management, security, and observability. 4) Container orchestration with Kubernetes for deployment. 5) API Gateway pattern for client-facing endpoints. 6) Circuit breaker pattern for fault tolerance. 7) Distributed tracing with OpenTelemetry for observability. 8) GitOps workflow for deployment automation."
    },
    "cybersecurity": {
        "triggers": ["cybersecurity", "cyber security", "security", "cyber threat", "zero trust", "security architecture", "hacking", "data breach"],
        "response": "Current cybersecurity landscape: 1) Zero Trust Architecture (ZTA) is now the standard - 'never trust, always verify'. 2) AI-powered threat detection is essential for real-time incident response. 3) Supply chain security is critical after high-profile attacks. 4) Quantum-resistant cryptography preparation is underway. 5) Identity and Access Management (IAM) with passwordless authentication is growing. 6) Cloud-native security tools (CNAPP) are replacing legacy solutions. 7) Ransomware-as-a-Service (RaaS) remains the top threat vector."
    },
    "cloud_architecture": {
        "triggers": ["cloud", "cloud architecture", "aws", "azure", "gcp", "cloud native", "serverless", "cloud computing"],
        "response": "Cloud architecture trends: 1) Multi-cloud and hybrid strategies are standard for enterprise resilience. 2) Serverless-first approach for new workloads reduces operational overhead. 3) Infrastructure as Code (IaC) with Terraform/Pulumi for reproducibility. 4) FinOps practices for cloud cost optimization. 5) Edge computing integration for latency-sensitive workloads. 6) Platform engineering with Internal Developer Platforms (IDPs). 7) AI/ML workloads driving GPU-as-a-Service adoption. 8) Sustainability-driven architecture decisions gaining importance."
    },
    "blockchain": {
        "triggers": ["blockchain", "block chain", "web3", "web 3", "crypto", "defi", "smart contract", "ethereum"],
        "response": "Blockchain ecosystem update: 1) Layer 2 scaling solutions (Optimistic and ZK rollups) are handling majority of transactions. 2) Real World Asset (RWA) tokenization is a major institutional focus. 3) DeFi protocols are maturing with better risk management. 4) Account abstraction (ERC-4337) improving user experience. 5) Cross-chain interoperability protocols enabling seamless asset transfers. 6) Central Bank Digital Currencies (CBDCs) in pilot across 20+ countries. 7) Decentralized Physical Infrastructure Networks (DePIN) emerging as a new category."
    },
    "startup_funding": {
        "triggers": ["startup", "start up", "funding", "venture capital", "vc", "investment", "series a", "seed round", "fundraising"],
        "response": "Startup funding landscape: 1) AI/ML startups command 40%+ of total VC funding globally. 2) Seed rounds averaging $3-5M, Series A at $15-25M for AI companies. 3) Key metrics investors focus on: ARR growth rate, net dollar retention, CAC payback period. 4) Climate tech and deep tech seeing increased institutional interest. 5) Revenue-based financing and alternative funding models growing. 6) Strategic corporate venture arms becoming more active. 7) Geographic diversification - Southeast Asia and Middle East emerging as new VC hotspots."
    },
    "quantum_computing": {
        "triggers": ["quantum", "quantum computing", "qubits", "quantum advantage", "quantum computer"],
        "response": "Quantum computing status: 1) IBM, Google, and startups like IonQ are racing toward practical quantum advantage. 2) Error correction breakthroughs bringing fault-tolerant quantum computing closer. 3) Quantum-as-a-Service (QaaS) platforms making quantum accessible to enterprises. 4) Hybrid quantum-classical algorithms showing promise in optimization and drug discovery. 5) Post-quantum cryptography standards finalized by NIST. 6) Quantum networking and quantum internet research accelerating. 7) Investment exceeding $30B globally with government and private sector contributions."
    },
    "devops_practices": {
        "triggers": ["devops", "dev ops", "ci/cd", "cicd", "platform engineering", "sre", "deployment", "infrastructure", "kubernetes", "docker"],
        "response": "Modern DevOps and Platform Engineering: 1) Platform Engineering has evolved beyond DevOps - building golden paths for developers. 2) GitOps with ArgoCD/Flux for declarative infrastructure management. 3) Policy-as-Code with OPA/Kyverno for automated compliance. 4) Shift-left security integrated into CI/CD pipelines. 5) Observability stack: metrics (Prometheus), logs (Loki), traces (Tempo/Jaeger). 6) Developer Experience (DX) metrics being tracked alongside DORA metrics. 7) AI-assisted code review and testing becoming standard practice."
    }
}
