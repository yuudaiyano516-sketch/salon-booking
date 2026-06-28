"use client";

import { useState, useEffect, useActionState } from "react";
import { createBooking, type BookingState } from "@/app/actions";

const MENU_OPTIONS = ["カット", "カラー", "パーマ", "トリートメント"];
const initialState: BookingState = { success: false, error: null };

export default function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [menu, setMenu] = useState(MENU_OPTIONS[0]);
  const [state, action, pending] = useActionState(createBooking, initialState);

  useEffect(() => {
    if (state.success) {
      setName("");
      setPhone("");
      setDate("");
      setTime("");
      setMenu(MENU_OPTIONS[0]);
    }
  }, [state.success]);

  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-md">
      <h1 className="mb-6 text-2xl font-bold text-zinc-900">予約フォーム</h1>

      {state.success && (
        <div className="mb-6 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
          ご予約ありがとうございます。内容を確認後、追ってご連絡いたします。
        </div>
      )}

      {state.error && (
        <div className="mb-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          エラーが発生しました: {state.error}
        </div>
      )}

      <form action={action} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-medium text-zinc-700">
            お名前
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="山田 花子"
            className="rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="text-sm font-medium text-zinc-700">
            電話番号
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="090-1234-5678"
            className="rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
          />
        </div>

        <div className="flex gap-4">
          <div className="flex flex-1 flex-col gap-1.5">
            <label htmlFor="date" className="text-sm font-medium text-zinc-700">
              予約日
            </label>
            <input
              id="date"
              name="date"
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
            />
          </div>

          <div className="flex flex-1 flex-col gap-1.5">
            <label htmlFor="time" className="text-sm font-medium text-zinc-700">
              予約時間
            </label>
            <input
              id="time"
              name="time"
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="menu" className="text-sm font-medium text-zinc-700">
            施術メニュー
          </label>
          <select
            id="menu"
            name="menu"
            value={menu}
            onChange={(e) => setMenu(e.target.value)}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
          >
            {MENU_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={pending}
          className="mt-2 rounded-lg bg-pink-600 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-pink-700 disabled:opacity-60"
        >
          {pending ? "送信中..." : "予約する"}
        </button>
      </form>
    </div>
  );
}
