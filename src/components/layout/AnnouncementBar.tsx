export default function AnnouncementBar() {
  const text = 'Enjoy Fast Shipping & Additional 5% Off On Prepaid Orders \u00a0|\u00a0 Free Returns within 7 days \u00a0|\u00a0 ';

  return (
    <div className="announcement-bar py-2 overflow-hidden">
      <div className="marquee whitespace-nowrap animate-marquee">
        {/* Doubled for seamless loop */}
        <div className="marquee-content inline-flex items-center">
          <span className="text-dark font-dmsans font-medium px-4">{text}</span>
          <span className="text-dark font-dmsans font-medium px-4">{text}</span>
          <span className="text-dark font-dmsans font-medium px-4">{text}</span>
          <span className="text-dark font-dmsans font-medium px-4">{text}</span>
        </div>
      </div>
    </div>
  );
}
