const SOURCE = `@TechLead(experience = "6+ years")
public final class NishaTamta implements BackendEngineer {

    private final List<String> stack = List.of(
        "Java", "Spring Boot", "AWS", "MuleSoft", "React"
    );

    private final Set<Cert> certs = EnumSet.of(
        AWS_DEVELOPER_ASSOCIATE,
        MULESOFT_DEVELOPER,
        SALESFORCE_PLATFORM_ADMIN
    );

    @Override
    public Service build(Requirement req) {
        // reliable by default, not by accident
        return design(req)
            .withIdempotency()
            .withRetries(Backoff.exponential())
            .withDeadLetterQueue()
            .observable()
            .ship();
    }
}`

const TOKEN =
  /("[^"]*")|(\/\/.*$)|(@\w+)|\b(public|private|final|class|implements|return|new|static)\b|\b([A-Z][A-Z0-9_]{2,})\b|\b([A-Z]\w*)\b|\b(\w+)(?=\()/g
const CLASSES = ['c-str', 'c-comment', 'c-ann', 'c-kw', 'c-const', 'c-type', 'c-fn']

function highlight(line) {
  const out = []
  let last = 0
  let match
  TOKEN.lastIndex = 0
  while ((match = TOKEN.exec(line)) !== null) {
    if (match.index > last) out.push(line.slice(last, match.index))
    const group = match.slice(1).findIndex(Boolean)
    out.push(
      <span key={match.index} className={CLASSES[group]}>
        {match[0]}
      </span>,
    )
    last = match.index + match[0].length
  }
  if (last < line.length) out.push(line.slice(last))
  return out
}

const LINES = SOURCE.split('\n')

export default function CodeWindow() {
  return (
    <div className="code-window panel reveal">
      <div className="window-bar">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="code-tab is-active">NishaTamta.java</span>
        <span className="code-tab">application.yml</span>
      </div>
      <pre className="code" aria-label="A Java class describing Nisha: a Technical Lead with 6+ years of experience, a stack of Java, Spring Boot, AWS, MuleSoft and React, three certifications, and a build method that adds idempotency, retries, a dead letter queue and observability.">
        <code>
          {LINES.map((line, i) => (
            <span className="code-line" key={i}>
              <span className="ln" aria-hidden="true">
                {i + 1}
              </span>
              <span className="lc">{line ? highlight(line) : ' '}</span>
            </span>
          ))}
        </code>
      </pre>
      <div className="code-status mono" aria-hidden="true">
        <span>Java 17</span>
        <span>✓ 0 problems</span>
        <span>Ln 24, Col 2</span>
      </div>
    </div>
  )
}
