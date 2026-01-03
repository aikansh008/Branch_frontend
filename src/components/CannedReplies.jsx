const replies = [
  "Your loan is currently under review.",
  "We have escalated this to our team.",
  "You will receive an update shortly."
];

export default function CannedReplies() {
  return (
    <div>
      <h4>Canned Replies</h4>
      {replies.map((r, i) => (
        <button
          key={i}
          onClick={() => navigator.clipboard.writeText(r)}
        >
          {r}
        </button>
      ))}
    </div>
  );
}
