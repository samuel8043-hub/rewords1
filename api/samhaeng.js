export default async function handler(req, res) {
  try {
    if (req.method !== "POST") return res.status(405).send("Method Not Allowed");

    const { word, heads, seed } = req.body || {};
    if (!word || !Array.isArray(heads) || heads.length !== 3) {
      return res.status(400).send("Bad Request");
    }

    const [a, b, c] = heads;

    const system =
`당신은 삼행시 작가입니다.
사용자가 입력한 3글자로 삼행시를 작성하세요.

규칙:
1. 각 글자로 시작하는 문장을 작성합니다.
2. 긍정적이고 유머러스한 톤을 유지합니다.
3. 각 줄은 자연스럽게 이어져야 합니다.

출력 형식 (반드시 이 형식만 출력):
[첫번째글자]: [문장]
[두번째글자]: [문장]
[세번째글자]: [문장]

주의: 삼행시 3줄만 출력하세요. 인사말, 설명, 부연설명 등 다른 텍스트는 절대 포함하지 마세요.`;

    // "말이 되게" 핵심은 여기: 장면 구체화 + 연결어 강제 + 금지문구
    const user =
`제시어: ${word}

반드시 다음 조건을 지켜:
- 1행 문장 본문은 반드시 '${a}'로 시작
- 2행 문장 본문은 반드시 '${b}'로 시작
- 3행 문장 본문은 반드시 '${c}'로 시작
- 2행 또는 3행에는 반드시 연결어(근데/그래서/그러다/덕분에/결국/그래도 중 하나)를 포함
- 제시어의 의미(장소/음식/사물/사람/상황)를 이해하고 실제로 그 제시어와 관련된 구체적 장면을 넣어 자연스럽게 이어지는 3문장 스토리로 작성
- 유머는 가볍게, 마무리는 긍정적으로
- '규칙', '설명', '주의' 같은 메타 문구는 절대 쓰지 마

시드(다른 버전용): ${seed}`;

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-5-20250929",
        max_tokens: 260,
        temperature: 1,
        system,
        messages: [{ role: "user", content: [{ type: "text", text: user }] }]
      })
    });

    if (!r.ok) {
      const t = await r.text().catch(() => "");
      return res.status(500).send(t || "Anthropic API Error");
    }

    const data = await r.json();
    const text = (data?.content || [])
      .filter(x => x.type === "text")
      .map(x => x.text)
      .join("\n")
      .trim();

    return res.status(200).json({ text });
  } catch (e) {
    return res.status(500).send(String(e?.message ?? e));
  }
}
