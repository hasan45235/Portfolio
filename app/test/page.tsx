import PixelPortrait from "@/components/PixelPortrait";

export default function TestPage() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-3xl">
        <PixelPortrait strokes={false} interactive />
      </div>
    </main>
  );
}
