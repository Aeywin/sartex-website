import Container from "../ui/Container";

export default function TrustStrip() {
  return (
    <section className="bg-white border-y border-[#ECE9E3]">

      <Container className="py-7">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">

          <p className="uppercase tracking-[4px] text-xs text-gray-500">
            Dermatologically Tested
          </p>

          <p className="uppercase tracking-[4px] text-xs text-gray-500">
            Suitable For All Skin Types
          </p>

          <p className="uppercase tracking-[4px] text-xs text-gray-500">
            Cruelty Free
          </p>

          <p className="uppercase tracking-[4px] text-xs text-gray-500">
            Made In India
          </p>

        </div>

      </Container>

    </section>
  );
}