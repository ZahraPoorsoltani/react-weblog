import { Link } from "react-router-dom";
import { useRef } from "react";

export default function Navbar() {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const openMenu = () => {
    dialogRef.current?.showModal();
  };

  const closeMenu = () => {
    dialogRef.current?.close();
  };

  return (
    <nav className="flex items-center justify-between p-6 lg:px-8 bg-gradient-to-r from-pink-400 to-purple-500 fixed top-0 left-0 right-0 z-50 shadow-md">
      <div className="flex lg:flex-1">
        <Link to="/" className="-m-1.5 p-1.5">
          <span className="sr-only">Your Company</span>
          <span className="font-semibold italic">وبلاک ریداکسی من</span>
        </Link>
      </div>

      {/* موبایل */}
      <div className="flex lg:hidden">
        <button
          type="button"
          onClick={openMenu}
          className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
        >
          <span className="sr-only">Open main menu</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6">
            <path
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* دسکتاپ */}
      <div className="hidden lg:flex lg:gap-x-12">
        <Link to="/users" className="text-sm/6 font-semibold text-gray-900">
          نویسندگان
        </Link>
        <a href="#" className="text-sm/6 font-semibold text-gray-900">
          Features
        </a>
        <a href="#" className="text-sm/6 font-semibold text-gray-900">
          Marketplace
        </a>
        <a href="#" className="text-sm/6 font-semibold text-gray-900">
          Company
        </a>
      </div>

      <div className="hidden lg:flex lg:flex-1 lg:justify-end">
        <Link
          to="/"
          className="text-sm/6 bg-transparent hover:bg-fuchsia-500 text-fuchsia-700 font-semibold hover:text-white py-2 px-4 border border-fuchsia-500 hover:border-transparent rounded"
        >
          ورود/ثبت‌نام
        </Link>
      </div>

      {/* Dialog موبایل */}
      <dialog
        ref={dialogRef}
        className="backdrop:bg-black/30 lg:hidden rounded-lg p-0 w-full max-w-sm"
      >
        <div className="fixed inset-0 focus:outline-none">
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-between">
              <Link to="/" className="-m-1.5 p-1.5">
                <span className="font-semibold italic">وبلاک ریداکسی من</span>
              </Link>

              <button
                type="button"
                onClick={closeMenu}
                className="-m-2.5 rounded-md p-2.5 text-gray-700"
              >
                <span className="sr-only">Close menu</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6">
                  <path
                    d="M6 18 18 6M6 6l12 12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6">
                  <Link
                    to="/users"
                    className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                    onClick={closeMenu}
                  >
                    نویسندگان
                  </Link>
                  <a href="#" className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                    Features
                  </a>
                  <a href="#" className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                    Marketplace
                  </a>
                  <a href="#" className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                    Company
                  </a>
                </div>

                <div className="py-6">
                  <a href="#" className="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                    ورود/ثبت‌نام
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </nav>
  );
}
