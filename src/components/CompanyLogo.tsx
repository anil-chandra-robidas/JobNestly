import Image from 'next/image';

interface CompanyLogoProps {
  logo: string | null;
  company: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function CompanyLogo({ logo, company, size = 'md' }: CompanyLogoProps) {
  const sizeClasses = {
    sm: 'w-10 h-10 text-xs',
    md: 'w-14 h-14 text-sm',
    lg: 'w-16 h-16 text-lg',
  };

  if (logo) {
    return (
      <div className={`${sizeClasses[size]} rounded-xl overflow-hidden bg-gray-100 flex-shrink-0`}>
        <Image src={logo} alt={`${company} logo`} width={64} height={64} className="w-full h-full object-cover" />
      </div>
    );
  }

  const initials = company.split(' ').map((word) => word[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className={`${sizeClasses[size]} rounded-xl bg-[#3b82f6]/10 flex items-center justify-center text-[#3b82f6] font-bold flex-shrink-0`}>
      {initials}
    </div>
  );
}
