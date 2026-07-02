import {
  Box,
  Chip,
  Container,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Stack,
  Tab,
  Tabs,
  Typography
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import EditNoteIcon from "@mui/icons-material/EditNote";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import PublishIcon from "@mui/icons-material/Publish";
import TranslateIcon from "@mui/icons-material/Translate";
import VisibilityIcon from "@mui/icons-material/Visibility";

const futureAreas = [
  { label: "Editor", icon: <EditNoteIcon fontSize="small" /> },
  { label: "Translation", icon: <TranslateIcon fontSize="small" /> },
  { label: "Preview", icon: <VisibilityIcon fontSize="small" /> },
  { label: "Export", icon: <PictureAsPdfIcon fontSize="small" /> },
  { label: "Published", icon: <PublishIcon fontSize="small" /> }
];

const scaffoldChecks = [
  "Electron shell is running with isolated renderer boundaries.",
  "React and MUI are wired for the desktop UI.",
  "No private resume data is loaded during this first increment."
];

export default function App(): JSX.Element {
  return (
    <Box component="main" className="app-shell">
      <Container maxWidth="lg" className="app-container">
        <Stack spacing={3}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={2}
          >
            <Box>
              <Typography component="h1" variant="h1">
                {window.resumeStudio?.appName ?? "Resume Studio"}
              </Typography>
              <Typography color="text.secondary">
                Local desktop workspace for Portuguese and English resume maintenance.
              </Typography>
            </Box>
            <Chip
              color="primary"
              variant="outlined"
              label="Scaffold initial"
              aria-label="Current implementation status"
            />
          </Stack>

          <Paper elevation={0} className="workspace-panel">
            <Tabs value={0} variant="scrollable" scrollButtons="auto" aria-label="Resume Studio areas">
              {futureAreas.map((area, index) => (
                <Tab
                  key={area.label}
                  icon={area.icon}
                  iconPosition="start"
                  label={area.label}
                  disabled={index !== 0}
                />
              ))}
            </Tabs>
            <Divider />

            <Box className="workspace-content">
              <Stack spacing={3}>
                <Box>
                  <Typography component="h2" variant="h2">
                    Desktop foundation
                  </Typography>
                  <Typography color="text.secondary">
                    This first increment proves the application shell, UI stack, and security posture before
                    adding private storage or resume workflows.
                  </Typography>
                </Box>

                <List disablePadding>
                  {scaffoldChecks.map((item) => (
                    <ListItem key={item} disableGutters>
                      <ListItemIcon className="check-icon">
                        <CheckCircleOutlineIcon color="primary" />
                      </ListItemIcon>
                      <ListItemText primary={item} />
                    </ListItem>
                  ))}
                </List>
              </Stack>
            </Box>
          </Paper>
        </Stack>
      </Container>
    </Box>
  );
}
