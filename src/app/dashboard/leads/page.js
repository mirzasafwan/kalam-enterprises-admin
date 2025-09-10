import prisma from "@/lib/prisma";
import { Container, Typography, Box } from "@mui/material";
import LeadTable from "@/components/ui/LeadTable";

export default async function LeadsPage() {
  const leads = await prisma.lead.findMany({
    include: {
      category: true,
      product: true,
    },
  });

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Leads
        </Typography>
        <LeadTable leads={leads} />
      </Box>
    </Container>
  );
}