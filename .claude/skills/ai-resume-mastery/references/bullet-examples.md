# Bullet Examples

## AI Engineer — LLM Product Engineering

- "Designed and shipped a multi-agent RAG pipeline for enterprise search, reducing hallucination rate from 18% to 4% and cutting average query resolution time by 55% (LangChain, GPT-4, Pinecone, FastAPI)."
- "Optimized LLM inference stack using vLLM with continuous batching, achieving 3.2x throughput improvement and reducing per-token cost by 41% at 500K daily requests."
- "Built a retrieval evaluation harness covering precision@k, NDCG, and faithfulness scoring across 12 domain-specific test sets; findings drove two architecture changes that lifted answer quality by 22%."
- "Implemented streaming response architecture for a customer-facing AI assistant, reducing perceived latency from 4.1s to 0.8s TTFT and increasing session completion rate by 19%."
- "Engineered a prompt caching layer that reduced LLM API costs by 34% while maintaining response quality parity across 98% of production queries (Redis, Python, Claude 3 Haiku)."
- "Fine-tuned Llama 3 8B on 50K domain-specific examples using QLoRA, achieving 91% of GPT-4 accuracy on internal benchmarks at 8% of inference cost."

## AI Engineer — MLOps / Infra / Deployment

- "Engineered end-to-end ML model serving platform on Kubernetes (Ray Serve, Helm) supporting 14 production models with 99.97% uptime and sub-150ms P99 inference latency."
- "Automated fine-tuning pipeline for domain-adapted LLMs using SFT and DPO, reducing fine-tune cycle from 3 days to 6 hours and enabling weekly model refresh cadence."
- "Migrated model monitoring from manual dashboards to automated drift detection (W&B + custom evals), cutting mean time to detect regressions from 5 days to under 4 hours."
- "Built CI/CD pipeline for LLM deployments with automated eval gating; blocked 7 regressions in first quarter by enforcing minimum threshold scores across benchmark suite."
- "Designed multi-region model serving architecture on GCP (Cloud Run, Vertex AI) supporting 10M+ daily inference calls with sub-200ms global P95 and 99.99% availability."
- "Reduced GPU memory footprint by 40% through 4-bit quantization and KV cache optimization, enabling deployment on 2x fewer A100s without measurable quality degradation."

## AI PM — Technical

- "Defined and owned the evaluation framework for a production summarization model, establishing 6 quality dimensions and ground-truth test sets; evals justified two model upgrades and one rollback decision."
- "Partnered with model team to ship instruction fine-tuned assistant, translating 40+ user research insights into training data criteria; post-launch CSAT improved from 3.2 to 4.4/5 across 200K users."
- "Led cross-functional team of 8 (3 engineers, 2 researchers, 1 designer, 2 data scientists) to launch AI-powered search from 0 to GA in 5 months; feature drives 28% of total weekly active sessions."
- "Authored safety review process for AI feature launches, working with trust and policy to gate 4 features and unblock 11 via structured risk framework; process adopted across 3 product teams."
- "Defined model quality acceptance criteria for a document extraction product, specifying precision/recall thresholds per document type; criteria used to gate 3 consecutive model upgrades."
- "Managed technical roadmap for AI platform serving 12 internal product teams, reducing model integration time from 6 weeks to 5 days through standardized SDK and documentation."

## AI PM — Product-led

- "Launched AI writing assistant for SMB segment, driving 34% increase in D7 retention and $2.1M incremental ARR within first two quarters post-launch."
- "Defined 3-quarter roadmap for an LLM-powered onboarding flow, prioritized through user interviews, funnel data, and competitive benchmarking; reduced time-to-first-value from 11 days to 3."
- "Ran 6 sequential A/B tests on AI recommendation surface, compounding CTR improvement from 2.1% to 5.8% and lifting downstream conversion by 18%."
- "Partnered with sales and CS to translate 200+ enterprise AI requests into a prioritized capability backlog; top 5 shipped items cited in 80% of renewal calls within 2 quarters."
- "Drove 0-to-1 launch of AI-powered search for a marketplace with 5M+ listings; feature reduced zero-result searches by 61% and lifted search-to-purchase conversion by 23%."
- "Defined north star metric framework for AI assistant product (task completion rate + quality score); aligned 3 teams and 2 quarters of roadmap around metrics that moved from 41% to 68%."

---

## Transformation examples

These show how to take a weak bullet and make it FAANG-quality.

**Before:** "Worked on improving the chatbot responses using AI."
**After:** "Re-architected the customer support chatbot retrieval layer using hybrid BM25 + embedding search, reducing hallucination rate from 22% to 6% and cutting escalation-to-human rate by 31% (LangChain, pgvector, GPT-4)."

**Before:** "Responsible for the ML pipeline."
**After:** "Owned end-to-end ML training and deployment pipeline for a real-time fraud detection model, reducing model update cycle from 2 weeks to daily and improving precision@1% FPR by 14 points (SageMaker, MLflow, Spark)."

**Before:** "Helped launch an AI feature that users liked."
**After:** "Launched AI-powered smart reply feature across mobile and web, driving 28% increase in message send rate among low-engagement users and contributing to a 9-point NPS improvement in that cohort."

**Before (PM):** "Led the team working on LLM products."
**After (PM):** "Owned product strategy for LLM-powered document intelligence product from discovery through GA; shipped 3 major capabilities in 2 quarters, growing paying customer base from 0 to 400+ enterprise accounts."
