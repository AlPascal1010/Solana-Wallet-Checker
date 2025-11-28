"use client";

interface Props {
  value: string;
  setValue: (v: string) => void;
  placeholder?: string;
}

export default function InputField({ value, setValue, placeholder }: Props) {
  return (
    <input
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder={placeholder}
      className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-700 focus:border-purple-500 outline-none"
    />
  );
}
