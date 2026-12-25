import {services} from './services';
export const pages:Record<string,[string,string]>={
 '/':['House Cleaning in Cherokee County, GA','Meet Liz and Amy and explore home, office and rental cleaning in Woodstock, Holly Springs, Canton and surrounding areas. Request a personal quote.'],
 '/services/':['Cleaning services in Cherokee County, GA','Compare regular, deep, move-in, move-out, Airbnb and office cleaning options and choose the right approach for your space.'],
 '/our-work/':['Before and after cleaning photos','See a deep clean from kitchen floors to trim, with side-by-side photos of real home cleaning results from The Tidy Gals.'],
 '/meet-us/':['Meet Liz Herber and Amy Hughes','Get to know the local team behind The Tidy Gals and learn what to discuss before your first cleaning visit.'],
 '/contact/':['Request a cleaning quote in Cherokee County','Contact The Tidy Gals about your property, preferred cleaning service, timing and priorities in and around Canton, Woodstock and Holly Springs.']
};
for(const service of services) pages[service.href]=[service.name+' in Cherokee County, GA',service.description+' See what to discuss before your visit and request a quote from The Tidy Gals.'];
export const indexable=import.meta.env.PUBLIC_SITE_INDEXING==='enabled';
