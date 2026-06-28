import { createClient, type Booking } from "@/app/lib/supabase";

export default async function AdminPage() {
  const supabase = createClient();
  const { data: bookings, error } = await supabase
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-2xl font-bold text-zinc-900">予約一覧</h1>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            データの取得に失敗しました: {error.message}
          </div>
        )}

        {!error && (!bookings || bookings.length === 0) && (
          <div className="rounded-2xl bg-white p-10 text-center text-zinc-400 shadow-sm">
            予約はまだありません。
          </div>
        )}

        {bookings && bookings.length > 0 && (
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-100 bg-zinc-50 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  <th className="px-5 py-3">お名前</th>
                  <th className="px-5 py-3">電話番号</th>
                  <th className="px-5 py-3">予約日</th>
                  <th className="px-5 py-3">予約時間</th>
                  <th className="px-5 py-3">施術メニュー</th>
                  <th className="px-5 py-3">受付日時</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking: Booking, i: number) => (
                  <tr
                    key={booking.id}
                    className={i % 2 === 0 ? "bg-white" : "bg-zinc-50/50"}
                  >
                    <td className="px-5 py-3 font-medium text-zinc-900">
                      {booking.name}
                    </td>
                    <td className="px-5 py-3 text-zinc-600">{booking.phone}</td>
                    <td className="px-5 py-3 text-zinc-600">{booking.date}</td>
                    <td className="px-5 py-3 text-zinc-600">{booking.time}</td>
                    <td className="px-5 py-3">
                      <span className="rounded-full bg-pink-50 px-2.5 py-0.5 text-xs font-medium text-pink-700">
                        {booking.menu}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-zinc-400">
                      {new Date(booking.created_at).toLocaleString("ja-JP")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
