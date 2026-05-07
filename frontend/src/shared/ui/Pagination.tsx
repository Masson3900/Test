import { Box, Button, Typography } from "@mui/material";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  const generatePaginationButtons = () => {
    const buttons = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        buttons.push(
          <Button
            key={i}
            variant={page === i ? "contained" : "outlined"}
            onClick={() => onPageChange(i)}
            sx={{
              minWidth: 36,
              backgroundColor: page === i ? "#00ad37" : "transparent",
              color: page === i ? "#fff" : "#00ad37",
              borderColor: "#00ad37",
              "&:hover": {
                backgroundColor: page === i ? "#008c2e" : "#f0f0f0",
              },
            }}
          >
            {i}
          </Button>
        );
      }
    } else if (totalPages <= 15) {
      buttons.push(
        <Button
          key={1}
          variant={page === 1 ? "contained" : "outlined"}
          onClick={() => onPageChange(1)}
          sx={{
            minWidth: 36,
            backgroundColor: page === 1 ? "#00ad37" : "transparent",
            color: page === 1 ? "#fff" : "#00ad37",
            borderColor: "#00ad37",
            "&:hover": {
              backgroundColor: page === 1 ? "#008c2e" : "#f0f0f0",
            },
          }}
        >
          1
        </Button>
      );

      if (page > 4) {
        buttons.push(<Typography key="start-dots" sx={{ mx: 1 }}>…</Typography>);
      }

      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);

      for (let i = start; i <= end; i++) {
        buttons.push(
          <Button
            key={i}
            variant={page === i ? "contained" : "outlined"}
            onClick={() => onPageChange(i)}
            sx={{
              minWidth: 36,
              backgroundColor: page === i ? "#00ad37" : "transparent",
              color: page === i ? "#fff" : "#00ad37",
              borderColor: "#00ad37",
              "&:hover": {
                backgroundColor: page === i ? "#008c2e" : "#f0f0f0",
              },
            }}
          >
            {i}
          </Button>
        );
      }

      if (page < totalPages - 3) {
        buttons.push(<Typography key="end-dots" sx={{ mx: 1 }}>…</Typography>);
      }

      buttons.push(
        <Button
          key={totalPages}
          variant={page === totalPages ? "contained" : "outlined"}
          onClick={() => onPageChange(totalPages)}
          sx={{
            minWidth: 36,
            backgroundColor: page === totalPages ? "#00ad37" : "transparent",
            color: page === totalPages ? "#fff" : "#00ad37",
            borderColor: "#00ad37",
            "&:hover": {
              backgroundColor: page === totalPages ? "#008c2e" : "#f0f0f0",
            },
          }}
        >
          {totalPages}
        </Button>
      );
    } else {
      buttons.push(
        <Button
          key={1}
          variant={page === 1 ? "contained" : "outlined"}
          onClick={() => onPageChange(1)}
          sx={{
            minWidth: 36,
            backgroundColor: page === 1 ? "#00ad37" : "transparent",
            color: page === 1 ? "#fff" : "#00ad37",
            borderColor: "#00ad37",
            "&:hover": {
              backgroundColor: page === 1 ? "#008c2e" : "#f0f0f0",
            },
          }}
        >
          1
        </Button>
      );

      if (page > 5) {
        buttons.push(<Typography key="start-dots" sx={{ mx: 1 }}>…</Typography>);
      }

      const start = Math.max(2, page - 2);
      const end = Math.min(9, page + 2);

      for (let i = start; i <= end; i++) {
        buttons.push(
          <Button
            key={i}
            variant={page === i ? "contained" : "outlined"}
            onClick={() => onPageChange(i)}
            sx={{
              minWidth: 36,
              backgroundColor: page === i ? "#00ad37" : "transparent",
              color: page === i ? "#fff" : "#00ad37",
              borderColor: "#00ad37",
              "&:hover": {
                backgroundColor: page === i ? "#008c2e" : "#f0f0f0",
              },
            }}
          >
            {i}
          </Button>
        );
      }

      if (page < totalPages - 4) {
        buttons.push(<Typography key="middle-dots" sx={{ mx: 1 }}>…</Typography>);
      }

      const lastStart = Math.max(10, totalPages - 2);
      for (let i = lastStart; i <= totalPages; i++) {
        buttons.push(
          <Button
            key={i}
            variant={page === i ? "contained" : "outlined"}
            onClick={() => onPageChange(i)}
            sx={{
              minWidth: 36,
              backgroundColor: page === i ? "#00ad37" : "transparent",
              color: page === i ? "#fff" : "#00ad37",
              borderColor: "#00ad37",
              "&:hover": {
                backgroundColor: page === i ? "#008c2e" : "#f0f0f0",
              },
            }}
          >
            {i}
          </Button>
        );
      }
    }

    return buttons;
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mt: 4, mb: 2, alignItems: "center" }}>
      <Button
        variant="outlined"
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page === 1}
        sx={{
          minWidth: 36,
          color: "#00ad37",
          borderColor: "#00ad37",
          "&:hover": {
            backgroundColor: "#f0f0f0",
            borderColor: "#00ad37",
          },
          "&:disabled": {
            color: "#ccc",
            borderColor: "#ccc",
          },
        }}
      >
        ‹
      </Button>
      {generatePaginationButtons()}
      <Button
        variant="outlined"
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        sx={{
          minWidth: 36,
          color: "#00ad37",
          borderColor: "#00ad37",
          "&:hover": {
            backgroundColor: "#f0f0f0",
            borderColor: "#00ad37",
          },
          "&:disabled": {
            color: "#ccc",
            borderColor: "#ccc",
          },
        }}
      >
        ›
      </Button>
    </Box>
  );
}
