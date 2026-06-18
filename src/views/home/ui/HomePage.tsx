"use client";

import { useEffect, useState } from "react";
import { TopBar } from "@widgets/TopBar";
import { Header } from "@widgets/Header";
import { Hero } from "@widgets/Hero";
import { BrandsStrip } from "@widgets/BrandsStrip";
import { CategoryGrid } from "@widgets/CategoryGrid";
import { FeaturedRow } from "@widgets/FeaturedRow";
import { Catalog } from "@widgets/Catalog";
import { SizeChart } from "@widgets/SizeChart";
import { About } from "@widgets/About";
import { Contact } from "@widgets/Contact";
import { Footer } from "@widgets/Footer";
import { MobileMenu } from "@widgets/MobileMenu";
import { InquiryCart, InquiryProvider, useInquiry } from "@features/inquiry";
import { ProductModal } from "@features/product-modal";
import { SearchOverlay } from "@features/search";
import type { CategoryId, Product } from "@shared/types";

const CAT_PAGES: ReadonlyArray<CategoryId> = ["training", "tournament"];
const CAT_PAGE_SET = new Set<string>(CAT_PAGES);

function HomePageInner() {
  const inquiry = useInquiry();
  const [page, setPage] = useState<string>("home");
  const [activeCat, setActiveCat] = useState<CategoryId>("training");
  const [openProductState, setOpenProductState] = useState<Product | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (CAT_PAGE_SET.has(page)) setActiveCat(page as CategoryId);
    if (page === "shop") setActiveCat("training");
  }, [page]);

  const handleNav = (id: string) => {
    setPage(id);
    if (CAT_PAGE_SET.has(id)) setActiveCat(id as CategoryId);
    if (id === "shop") setActiveCat("training");
    setTimeout(() => {
      if (id === "about") document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
      else if (id === "contact") document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      else if (id === "sizes") document.getElementById("size-chart")?.scrollIntoView({ behavior: "smooth" });
      else if (id === "shop" || CAT_PAGE_SET.has(id)) {
        document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 50);
  };

  const openProduct = (p: Product) => setOpenProductState(p);
  const closeProduct = () => setOpenProductState(null);

  const goToContact = () => {
    inquiry.setOpen(false);
    setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 200);
  };

  const submitContact = (form: { name: string }) => {
    inquiry.showToast(`Заявка отправлена — мы свяжемся с вами, ${form.name}`);
  };

  const showHome = page === "home";
  const showShop = page === "shop" || CAT_PAGE_SET.has(page);

  return (
    <>
      <TopBar />
      <Header
        active={page}
        setActive={handleNav}
        openCart={() => inquiry.setOpen(true)}
        openSearch={() => setSearchOpen(true)}
        openMobileMenu={() => setMenuOpen(true)}
        cartCount={inquiry.items.length}
      />
      <MobileMenu
        open={menuOpen}
        active={page}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleNav}
      />

      {showHome && (
        <>
          <Hero goShop={() => handleNav("shop")} />
          <BrandsStrip />
          <CategoryGrid open={(id) => handleNav(id)} />
          <FeaturedRow openProduct={openProduct} />
          <Catalog activeCat={activeCat} setActiveCat={setActiveCat} openProduct={openProduct} />
          <SizeChart />
          <About />
          <Contact onSubmit={submitContact} />
        </>
      )}

      {showShop && !showHome && (
        <>
          <Catalog activeCat={activeCat} setActiveCat={setActiveCat} openProduct={openProduct} />
          <SizeChart />
          <About />
          <Contact onSubmit={submitContact} />
        </>
      )}

      {page === "about" && (
        <>
          <About />
          <BrandsStrip />
          <Contact onSubmit={submitContact} />
        </>
      )}

      {page === "sizes" && (
        <>
          <SizeChart />
          <Contact onSubmit={submitContact} />
        </>
      )}

      {page === "contact" && (
        <>
          <Contact onSubmit={submitContact} />
          <About />
        </>
      )}

      <Footer />

      <ProductModal product={openProductState} onClose={closeProduct} />
      <InquiryCart goToContact={goToContact} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} onSelect={openProduct} />

      <div className={`toast ${inquiry.toast ? "show" : ""}`}>{inquiry.toast}</div>
    </>
  );
}

export function HomePage() {
  return (
    <InquiryProvider>
      <HomePageInner />
    </InquiryProvider>
  );
}
