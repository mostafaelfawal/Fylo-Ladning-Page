type Service = {
  img: string;
  title: string;
  description: string;
};

export default function ServiceCard({ img, title, description }: Service) {
  return (
    <article className="flex flex-col items-center justify-center gap-3 max-w-100">
      <img src={img} alt="serviceImg" />
      <h2 className="font-semibold text-2xl">{title}</h2>
      <p className="text-gray-400">{description}</p>
    </article>
  );
}
