export default function Insights({ insights }: any) {
  return (
    <div className="card">
      <h2>Insights</h2>
      <p>Total Notes: {insights.total_notes}</p>
      <p>Last 7 Days: {insights.recent_notes}</p>
    </div>
  );
}