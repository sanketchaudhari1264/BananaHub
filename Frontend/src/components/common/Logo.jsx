import companyLogo from '../../assets/logo/logo (2).png'

export default function Logo() {
  return (
    <div className="logo">
      <span className="logo-mark">
        <img src={companyLogo} alt="" />
      </span>
      <span className="logo-name" aria-label="BananaHub">
        <b className="logo-word logo-word--banana">Banana</b>
        <b className="logo-word logo-word--hub">Hub</b>
      </span>
    </div>
  )
}
