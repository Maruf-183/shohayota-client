import SectionHeading from "@/components/section-heading";

const photos = [
  {
    src: "https://images.pexels.com/photos/5029855/pexels-photo-5029855.jpeg?auto=compress&cs=tinysrgb&w=800",
    caption: "Neighbours clearing a green field",
  },
  {
    src: "https://images.pexels.com/photos/5029860/pexels-photo-5029860.jpeg?auto=compress&cs=tinysrgb&w=800",
    caption: "A clean-up team at work",
  },
  {
    src: "https://images.pexels.com/photos/5036790/pexels-photo-5036790.jpeg?auto=compress&cs=tinysrgb&w=800",
    caption: "Young volunteers by the lake",
  },
  {
    src: "https://images.pexels.com/photos/5029856/pexels-photo-5029856.jpeg?auto=compress&cs=tinysrgb&w=800",
    caption: "Cleaning up together",
  },
  {
    src: "https://images.pexels.com/photos/36713503/pexels-photo-36713503/free-photo-of-volunteers-cleaning-beach-for-environmental-conservation.jpeg?auto=compress&cs=tinysrgb&w=800",
    caption: "Beach clean-up drive",
  },
  {
    src: "https://images.pexels.com/photos/36713499/pexels-photo-36713499/free-photo-of-volunteers-cleaning-riverbank-to-save-environment.jpeg?auto=compress&cs=tinysrgb&w=800",
    caption: "Riverbank clean-up",
  },
];

export default function GallerySection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading
        title="Moments from the community"
        subtitle="The kind of work neighbours do together on Shohayota."
      />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {photos.map((photo) => (
          <figure
            key={photo.src}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-muted"
          >
            <img
              src={photo.src}
              alt={photo.caption}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-8 text-sm font-medium text-white">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        Photos courtesy of Pexels.
      </p>
    </section>
  );
}