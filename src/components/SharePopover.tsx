import { Share2, Link2, Twitter, Facebook, Linkedin, MessageCircle, Mail } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { toast } from "sonner";
import { useI18n } from "@/lib/i18n";

interface SharePopoverProps {
  url: string;
  title: string;
  triggerClassName?: string;
}

export function SharePopover({ url, title, triggerClassName }: SharePopoverProps) {
  const { t } = useI18n();

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const platforms = [
    {
      label: "Twitter / X",
      icon: <Twitter className="h-4 w-4" />,
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      color: "hover:text-[#1DA1F2]",
    },
    {
      label: "Facebook",
      icon: <Facebook className="h-4 w-4" />,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      color: "hover:text-[#1877F2]",
    },
    {
      label: "LinkedIn",
      icon: <Linkedin className="h-4 w-4" />,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      color: "hover:text-[#0A66C2]",
    },
    {
      label: "WhatsApp",
      icon: <MessageCircle className="h-4 w-4" />,
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      color: "hover:text-[#25D366]",
    },
    {
      label: "Email",
      icon: <Mail className="h-4 w-4" />,
      href: `mailto:?subject=${encodedTitle}&body=${encodedTitle}%0A%0A${encodedUrl}`,
      color: "hover:text-primary",
    },
  ];

  const copyLink = () => {
    navigator.clipboard.writeText(url);
    toast.success(t("linkCopied"));
  };

  return (
    <Popover>
      <PopoverTrigger
        onClick={(e) => e.stopPropagation()}
        className={triggerClassName ?? "rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"}
        aria-label={t("share")}
      >
        <Share2 className="h-5 w-5" />
      </PopoverTrigger>
      <PopoverContent className="w-44 p-2" align="end" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
        <p className="mb-1.5 px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide">{t("shareVia")}</p>
        {platforms.map((p) => (
          <a
            key={p.label}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-foreground transition-colors hover:bg-accent ${p.color}`}
          >
            {p.icon}
            {p.label}
          </a>
        ))}
        <div className="my-1 border-t" />
        <button
          onClick={(e) => { e.stopPropagation(); copyLink(); }}
          className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-foreground transition-colors hover:bg-accent hover:text-primary"
        >
          <Link2 className="h-4 w-4" />
          {t("copyLink")}
        </button>
      </PopoverContent>
    </Popover>
  );
}
