// src/components/ui/LeadTable.js
"use client";

import { Table, TableBody, TableCell, TableHead, TableRow, Paper } from "@mui/material";

export default function LeadTable({ leads }) {
  return (
    <Paper>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Product</TableCell>
            <TableCell>Page Source</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Created At</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {leads.map((lead) => (
            <TableRow key={lead.id}>
              <TableCell>{lead.name}</TableCell>
              <TableCell>{lead.email}</TableCell>
              <TableCell>{lead.phone || "N/A"}</TableCell>
              <TableCell>{lead.category?.name || "N/A"}</TableCell>
              <TableCell>{lead.product?.name || "N/A"}</TableCell>
              <TableCell>{lead.pageSource || "N/A"}</TableCell>
              <TableCell>{lead.status}</TableCell>
              <TableCell>{new Date(lead.createdAt).toLocaleDateString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}