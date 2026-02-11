const ResponseLog = ({ result }) => {
  const getContent = () => {
    if (!result) return { cls: "neutral", text: "— awaiting request —" };
    const text =
      typeof result.data === "object"
        ? JSON.stringify(result.data, null, 2)
        : result.data;
    return {
      cls: result.ok ? "ok" : "error",
      text: `${result.ok ? "✓ " : "✗ "}${text}`,
    };
  };

  const { cls, text } = getContent();

  return (
    <div className="response-log">
      <div className="response-log__label">API Response</div>
      <div className={`response-log__content response-log__content--${cls}`}>
        {text}
      </div>
    </div>
  );
};

export default ResponseLog;
