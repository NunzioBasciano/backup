import BadgeImage from '@/public/sidebar/badge.svg';
import VoucherImage from '@/public/sidebar/voucher.svg';
import TacticImage from '@/public/sidebar/tactic.svg';
import ElectricalServicesImage from '@/public/sidebar/electrical-services.svg';
import DashboardImage from '@/public/sidebar/dashboard.svg';
import SavingsImage from '@/public/sidebar/savings.svg';
import FaceImage from '@/public/sidebar/face.svg';
import CalendarViewDayImage from '@/public/sidebar/calendar-view-day1.svg';

export const adminArray = [
  {
    href: '/',
    ImageComponent: DashboardImage,
    textLink: 'Dashboard',
    targetSegment: null,
  },
  {
    href: '/projects',
    ImageComponent: TacticImage,
    textLink: 'Progetti',
    targetSegment: 'projects',
  },
  {
    href: '/services-page',
    ImageComponent: ElectricalServicesImage,
    textLink: 'Servizi',
    targetSegment: 'services-page',
  },
  {
    href: '/registry',
    ImageComponent: BadgeImage,
    textLink: 'Anagrafica',
    targetSegment: 'registry',
  },
  {
    href: '/requests',
    ImageComponent: CalendarViewDayImage,
    textLink: 'Rimborso',
    targetSegment: 'requests',
  },
  {
    href: '/users',
    ImageComponent: FaceImage,
    textLink: 'Utenti',
    targetSegment: 'users',
  },
];

export const operatorArray = [
  {
    href: '/registry',
    ImageComponent: BadgeImage,
    textLink: 'Anagrafica',
    targetSegment: 'registry',
  },
  {
    href: '/projects',
    ImageComponent: TacticImage,
    textLink: 'Progetti',
    targetSegment: 'projects',
  },
  {
    href: '/voucher',
    ImageComponent: VoucherImage,
    textLink: 'Emissione Voucher',
    targetSegment: 'voucher',
  },

  {
    href: '/requests',
    ImageComponent: CalendarViewDayImage,
    textLink: 'Rimborso',
    targetSegment: 'requests',
  },
];
export const cooperativeArray = [
  {
    href: '/',
    ImageComponent: DashboardImage,
    textLink: 'Dashboard',
    targetSegment: null,
  },
  {
    href: '/projects',
    ImageComponent: TacticImage,
    textLink: 'Progetti',
    targetSegment: 'projects',
  },
  {
    href: '/services-page',
    ImageComponent: ElectricalServicesImage,
    textLink: 'Servizi',
    targetSegment: 'services-page',
  },
  {
    href: '/registry',
    ImageComponent: BadgeImage,
    textLink: 'Anagrafica',
    targetSegment: 'registry',
  },
  {
    href: '/requests',
    ImageComponent: CalendarViewDayImage,
    textLink: 'Rimborso',
    targetSegment: 'requests',
  },
  /*  
  {
    href: '/management-control',
    ImageComponent: SavingsImage,
    textLink: 'Controllo gestione',
    targetSegment: 'management-control',
  }, */
  {
    href: '/users',
    ImageComponent: FaceImage,
    textLink: 'Utenti',
    targetSegment: 'users',
  },
];
