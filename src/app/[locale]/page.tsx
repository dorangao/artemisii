import { redirect } from "next/navigation";
import { isLocale } from "@/i18n/config";

type LocaleHomePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function LocaleHomePage({ params }: LocaleHomePageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    redirect("/en/flight-sim");
  }

  redirect(`/${locale}/flight-sim`);
}
