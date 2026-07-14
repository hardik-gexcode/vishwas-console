export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-6">
      <div className="mx-auto max-w-6xl px-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
        <p>VISHWAS — built for Finspark Hackathon 2026 by Team VISHWAS, JECRC Foundation, Jaipur.</p>
        <p>Cryptography note: this demo fingerprints proofs with real SHA-256 (Web Crypto). Production design uses CRYSTALS-Dilithium + zk-SNARK — see /docs.</p>
      </div>
    </footer>
  );
}
