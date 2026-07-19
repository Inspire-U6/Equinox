"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import TranslateIcon from "@mui/icons-material/Translate";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import { signOut } from "@/app/dashboard/actions";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { TranslationKey } from "@/lib/i18n/dictionary";

const DRAWER_WIDTH = 264;

const NAV_ITEMS: { href: string; labelKey: TranslationKey; icon: typeof DashboardOutlinedIcon }[] = [
  { href: "/dashboard", labelKey: "nav.overview", icon: DashboardOutlinedIcon },
  { href: "/dashboard/horses/new", labelKey: "nav.addHorse", icon: AddCircleOutlineIcon },
  { href: "/dashboard/settings", labelKey: "nav.settings", icon: SettingsOutlinedIcon },
];

function NavContent({ pathname }: { pathname: string }) {
  const { t } = useLanguage();

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <Toolbar sx={{ gap: 1, px: 3 }}>
        <Typography variant="h6" component={Link} href="/" sx={{ color: "primary.dark", textDecoration: "none" }}>
          Nabd
        </Typography>
        <Typography sx={{ color: "primary.main", opacity: 0.7 }} dir="rtl">
          نبض
        </Typography>
      </Toolbar>

      <List sx={{ px: 1.5, flex: 1 }}>
        {NAV_ITEMS.map(({ href, labelKey, icon: Icon }) => {
          const active = href === "/dashboard" ? pathname === href : pathname.startsWith(href);
          return (
            <ListItemButton
              key={href}
              component={Link}
              href={href}
              selected={active}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                "&.Mui-selected": {
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  "&:hover": { bgcolor: "primary.dark" },
                  "& .MuiListItemIcon-root": { color: "primary.contrastText" },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: "primary.dark" }}>
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary={t(labelKey)} />
            </ListItemButton>
          );
        })}
      </List>

      <Divider />
      <Box sx={{ p: 2 }}>
        <form action={signOut}>
          <ListItemButton type="submit" component="button" sx={{ borderRadius: 2, width: "100%" }}>
            <ListItemIcon sx={{ minWidth: 36, color: "primary.dark" }}>
              <LogoutOutlinedIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary={t("nav.signOut")} />
          </ListItemButton>
        </form>
      </Box>
    </Box>
  );
}

export default function DashboardShell({
  userEmail,
  children,
}: {
  userEmail: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t, dir, toggle } = useLanguage();
  const drawerAnchor = dir === "rtl" ? "right" : "left";

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${DRAWER_WIDTH}px)` },
          ...(dir === "rtl"
            ? { mr: { sm: `${DRAWER_WIDTH}px` } }
            : { ml: { sm: `${DRAWER_WIDTH}px` } }),
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <IconButton
            edge="start"
            onClick={() => setMobileOpen(true)}
            sx={{ display: { sm: "none" }, color: "primary.dark" }}
          >
            <MenuIcon />
          </IconButton>
          <Box sx={{ flex: 1 }} />
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Tooltip title={t("nav.switchToArabicLabel")}>
              <Button
                onClick={toggle}
                size="small"
                startIcon={<TranslateIcon fontSize="small" />}
                sx={{ color: "primary.dark", minWidth: 0 }}
              >
                {t("nav.switchToArabic")}
              </Button>
            </Tooltip>
            <Typography variant="body2" sx={{ display: { xs: "none", sm: "block" }, opacity: 0.7 }}>
              {userEmail}
            </Typography>
            <Avatar sx={{ width: 32, height: 32, bgcolor: "primary.main", fontSize: 14 }}>
              {userEmail.slice(0, 1).toUpperCase()}
            </Avatar>
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: DRAWER_WIDTH }, flexShrink: { sm: 0 } }}>
        <Drawer
          variant="temporary"
          anchor={drawerAnchor}
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": { width: DRAWER_WIDTH },
          }}
        >
          <NavContent pathname={pathname} />
        </Drawer>
        <Drawer
          variant="permanent"
          anchor={drawerAnchor}
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": { width: DRAWER_WIDTH, boxSizing: "border-box" },
          }}
          open
        >
          <NavContent pathname={pathname} />
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { sm: `calc(100% - ${DRAWER_WIDTH}px)` },
          minWidth: 0,
        }}
      >
        <Toolbar />
        <Box sx={{ p: { xs: 2, sm: 4 } }}>{children}</Box>
      </Box>
    </Box>
  );
}
