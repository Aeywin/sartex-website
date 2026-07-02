import Card from "../ui/Card";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

const items = [
  {
    title: "Dermatologically Tested",
    desc: "Developed with skin compatibility and everyday use in mind.",
  },
  {
    title: "Suitable For All Skin Types",
    desc: "Designed for oily, dry, combination and normal skin.",
  },
  {
    title: "Thoughtfully Formulated",
    desc: "High-performance ingredients inspired by Korean skincare innovation.",
  },
  {
    title: "Cruelty Free",
    desc: "Never tested on animals. Clean, responsible skincare.",
  },
];

export default function WhySartex() {
  return (
    <section className="bg-[#FAFAF7] py-36">

      <Container>

        <SectionTitle
          badge="WHY SARTEX"
          title={
            <>
              Built Around
              <br />
              Better Skin.
            </>
          }
        />

        <div className="grid lg:grid-cols-2 gap-8 mt-20">

          {items.map((item) => (

            <Card
              key={item.title}
              className="p-12 hover:shadow-xl transition"
            >

              <h3 className="text-3xl font-bold">
                {item.title}
              </h3>

              <p className="mt-6 text-lg text-gray-600 leading-8">
                {item.desc}
              </p>

            </Card>

          ))}

        </div>

      </Container>

    </section>
  );
}