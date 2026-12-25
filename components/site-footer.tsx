export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-edge/70 bg-footer">
      <div className="shell flex flex-col items-center py-9 text-center">
        <p className="text-[14px] text-fog">| Connecting Talent With Opportunity |</p>
        <p className="mt-2 text-[13px] text-[#858585]">
          © {year} M. Sai Kumar. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
