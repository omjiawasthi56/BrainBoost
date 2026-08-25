import "../Component/Comparison.css";

export default function Comparison() {
  return (
    <section className="comparison">

      <span className="comparison-tag">
        COMPARISON
      </span>

      <h1>Why Choose Us?</h1>

      <div className="comparison-container">

        {/* Traditional Study */}

        <div className="compare-card traditional">

          <h2>📚 Traditional Study</h2>

          <div className="compare-item">
            ❌ Long revision time
          </div>

          <div className="compare-item">
            ❌ Manual note making
          </div>

          <div className="compare-item">
            ❌ No progress tracking
          </div>

        </div>

        {/* BrainBoost */}

        <div className="compare-card brainboost">

          <h2>🚀 BrainBoost</h2>

          <div className="compare-item">
            ✅ AI summaries in seconds
          </div>

          <div className="compare-item">
            ✅ Instant quiz generation
          </div>

          <div className="compare-item">
            ✅ Progress analytics
          </div>

          <div className="compare-item">
            ✅ Smart study planner
          </div>

        </div>

      </div>

    </section>
  );
}