export default function Footer() {
  return (
    <footer className="relative z-10 bg-primary-light backdrop-blur-sm shadow-md mt-8">
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">About Echo</h3>
            <p className="text-black/80">
              A platform for students to voice their concerns and make positive changes in their academic environment.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-black/80 hover:text-primary">Home</a></li>
              <li><a href="#" className="text-black/80 hover:text-primary">Create Wave</a></li>
              <li><a href="#" className="text-black/80 hover:text-primary">Categories</a></li>
              <li><a href="#" className="text-black/80 hover:text-primary">Top Waves</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-black/80 hover:text-primary">Help Center</a></li>
              <li><a href="#" className="text-black/80 hover:text-primary">Guidelines</a></li>
              <li><a href="#" className="text-black/80 hover:text-primary">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-8 pt-6  text-center text-black/80">
          <p>© 2025 Echo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}