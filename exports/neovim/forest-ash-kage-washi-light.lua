-- Forest Ash Theme — Neovim/Vim Lua Colorscheme
-- Generated: 2026-12-16
-- Usage: place in ~/.config/nvim/colors/forest-ash.lua
--        then add  vim.cmd("colorscheme forest-ash")  to your init.lua
-- Compatible with: Neovim 0.8+, Vim 9+ (via vim.api shim)

local M = {}

M.colors = {
  bg        = "#F6F8F8",
  fg        = "#2D3C32",
  accent    = "#2A6D57",
  ui_bg     = "#EDF1F0",
  selection = "#C9D9D5",
  comment   = "#5B7970",
  keyword   = "#227055",
  string    = "#256F56",
  func      = "#235B45",
  type      = "#27624C",
  number    = "#236950",
  variable  = "#2A3C2E",
}

function M.setup()
  vim.o.background = "light"
  vim.cmd("highlight clear")
  if vim.fn.exists("syntax_on") then vim.cmd("syntax reset") end
  vim.g.colors_name = "Forest Ash Kage Washi Light"

  -- ── Highlights ─────────────────────────────────────────────────────────────
  vim.api.nvim_set_hl(0, "Normal", { fg = "#2D3C32", bg = "#F6F8F8" })
  vim.api.nvim_set_hl(0, "NormalFloat", { fg = "#2D3C32", bg = "#EDF1F0" })
  vim.api.nvim_set_hl(0, "NormalNC", { fg = "#2D3C32cc", bg = "#F6F8F8" })
  vim.api.nvim_set_hl(0, "CursorLine", { bg = "#F6F8F830" })
  vim.api.nvim_set_hl(0, "CursorLineNr", { fg = "#2D3C32", bold = true })
  vim.api.nvim_set_hl(0, "LineNr", { fg = "#5E7065" })
  vim.api.nvim_set_hl(0, "Visual", { bg = "#C9D9D5" })
  vim.api.nvim_set_hl(0, "VisualNOS", { bg = "#C9D9D5" })
  vim.api.nvim_set_hl(0, "Search", { fg = "#F6F8F8", bg = "#2A6D57" })
  vim.api.nvim_set_hl(0, "IncSearch", { fg = "#F6F8F8", bg = "#227055" })
  vim.api.nvim_set_hl(0, "MatchParen", { fg = "#2A6D57", bold = true })
  vim.api.nvim_set_hl(0, "StatusLine", { fg = "#2D3C32", bg = "#EDF1F0" })
  vim.api.nvim_set_hl(0, "StatusLineNC", { fg = "#2D3C3288", bg = "#EDF1F0" })
  vim.api.nvim_set_hl(0, "TabLine", { fg = "#2D3C3288", bg = "#EDF1F0" })
  vim.api.nvim_set_hl(0, "TabLineSel", { fg = "#2D3C32", bg = "#F6F8F8" })
  vim.api.nvim_set_hl(0, "TabLineFill", { bg = "#EDF1F0" })
  vim.api.nvim_set_hl(0, "WinSeparator", { fg = "#D0D6D4" })
  vim.api.nvim_set_hl(0, "VertSplit", { fg = "#D0D6D4" })
  vim.api.nvim_set_hl(0, "Pmenu", { fg = "#2D3C32", bg = "#EDF1F0" })
  vim.api.nvim_set_hl(0, "PmenuSel", { fg = "#F6F8F8", bg = "#2A6D57" })
  vim.api.nvim_set_hl(0, "PmenuSbar", { bg = "#EDF1F0" })
  vim.api.nvim_set_hl(0, "PmenuThumb", { bg = "#2A6D57" })
  vim.api.nvim_set_hl(0, "SignColumn", { bg = "#EDF1F0" })
  vim.api.nvim_set_hl(0, "FoldColumn", { fg = "#5B7970", bg = "#EDF1F0" })
  vim.api.nvim_set_hl(0, "Folded", { fg = "#5B7970", bg = "#EDF1F0" })
  vim.api.nvim_set_hl(0, "ErrorMsg", { fg = "#256F56" })
  vim.api.nvim_set_hl(0, "WarningMsg", { fg = "#236950" })
  vim.api.nvim_set_hl(0, "Question", { fg = "#235B45" })
  vim.api.nvim_set_hl(0, "MoreMsg", { fg = "#235B45" })
  vim.api.nvim_set_hl(0, "DiffAdd", { bg = "#23695030" })
  vim.api.nvim_set_hl(0, "DiffChange", { bg = "#2A6D5730" })
  vim.api.nvim_set_hl(0, "DiffDelete", { bg = "#256F5630" })
  vim.api.nvim_set_hl(0, "DiffText", { bg = "#2A6D5760" })
  vim.api.nvim_set_hl(0, "Comment", { fg = "#5B7970", italic = true })
  vim.api.nvim_set_hl(0, "Keyword", { fg = "#227055", bold = true })
  vim.api.nvim_set_hl(0, "Statement", { fg = "#227055" })
  vim.api.nvim_set_hl(0, "Conditional", { fg = "#227055" })
  vim.api.nvim_set_hl(0, "Repeat", { fg = "#227055" })
  vim.api.nvim_set_hl(0, "Operator", { fg = "#2D3C32" })
  vim.api.nvim_set_hl(0, "String", { fg = "#256F56" })
  vim.api.nvim_set_hl(0, "Number", { fg = "#236950" })
  vim.api.nvim_set_hl(0, "Float", { fg = "#236950" })
  vim.api.nvim_set_hl(0, "Boolean", { fg = "#236950" })
  vim.api.nvim_set_hl(0, "Identifier", { fg = "#2A3C2E" })
  vim.api.nvim_set_hl(0, "Function", { fg = "#235B45" })
  vim.api.nvim_set_hl(0, "Type", { fg = "#27624C" })
  vim.api.nvim_set_hl(0, "TypeDef", { fg = "#27624C" })
  vim.api.nvim_set_hl(0, "StorageClass", { fg = "#227055" })
  vim.api.nvim_set_hl(0, "Structure", { fg = "#27624C" })
  vim.api.nvim_set_hl(0, "Constant", { fg = "#236950" })
  vim.api.nvim_set_hl(0, "PreProc", { fg = "#227055" })
  vim.api.nvim_set_hl(0, "Include", { fg = "#227055" })
  vim.api.nvim_set_hl(0, "Define", { fg = "#227055" })
  vim.api.nvim_set_hl(0, "Macro", { fg = "#2A6D57" })
  vim.api.nvim_set_hl(0, "Special", { fg = "#2A6D57" })
  vim.api.nvim_set_hl(0, "Delimiter", { fg = "#2D3C32" })
  vim.api.nvim_set_hl(0, "Tag", { fg = "#227055" })
  vim.api.nvim_set_hl(0, "Error", { fg = "#256F56", bold = true })
  vim.api.nvim_set_hl(0, "Todo", { fg = "#F6F8F8", bg = "#2A6D57", bold = true })
  vim.api.nvim_set_hl(0, "DiagnosticError", { fg = "#256F56" })
  vim.api.nvim_set_hl(0, "DiagnosticWarn", { fg = "#236950" })
  vim.api.nvim_set_hl(0, "DiagnosticInfo", { fg = "#235B45" })
  vim.api.nvim_set_hl(0, "DiagnosticHint", { fg = "#5B7970" })
  vim.api.nvim_set_hl(0, "DiagnosticUnderlineError", { sp = "#256F56", underline = true })
  vim.api.nvim_set_hl(0, "DiagnosticUnderlineWarn", { sp = "#236950", underline = true })
  vim.api.nvim_set_hl(0, "@comment", { fg = "#5B7970", italic = true })
  vim.api.nvim_set_hl(0, "@keyword", { fg = "#227055", bold = true })
  vim.api.nvim_set_hl(0, "@string", { fg = "#256F56" })
  vim.api.nvim_set_hl(0, "@number", { fg = "#236950" })
  vim.api.nvim_set_hl(0, "@float", { fg = "#236950" })
  vim.api.nvim_set_hl(0, "@function", { fg = "#235B45" })
  vim.api.nvim_set_hl(0, "@function.call", { fg = "#235B45" })
  vim.api.nvim_set_hl(0, "@method", { fg = "#235B45" })
  vim.api.nvim_set_hl(0, "@method.call", { fg = "#235B45" })
  vim.api.nvim_set_hl(0, "@type", { fg = "#27624C" })
  vim.api.nvim_set_hl(0, "@type.builtin", { fg = "#27624C" })
  vim.api.nvim_set_hl(0, "@variable", { fg = "#2A3C2E" })
  vim.api.nvim_set_hl(0, "@parameter", { fg = "#2A3C2E", italic = true })
  vim.api.nvim_set_hl(0, "@property", { fg = "#2A3C2E" })
  vim.api.nvim_set_hl(0, "@constant", { fg = "#236950" })
  vim.api.nvim_set_hl(0, "@constructor", { fg = "#27624C" })
  vim.api.nvim_set_hl(0, "@punctuation.bracket", { fg = "#2D3C32" })
  vim.api.nvim_set_hl(0, "@punctuation.delimiter", { fg = "#2D3C32" })
  vim.api.nvim_set_hl(0, "@tag", { fg = "#227055" })
  vim.api.nvim_set_hl(0, "@tag.attribute", { fg = "#2A3C2E" })
  vim.api.nvim_set_hl(0, "@tag.delimiter", { fg = "#2D3C32" })

  -- ── Terminal colors ────────────────────────────────────────────────────────
  vim.g.terminal_color_0     = "#353C42"
  vim.g.terminal_color_8 = "#5C666E"
  vim.g.terminal_color_1     = "#B03A4A"
  vim.g.terminal_color_9 = "#A7293A"
  vim.g.terminal_color_2     = "#27724F"
  vim.g.terminal_color_10 = "#1A6542"
  vim.g.terminal_color_3     = "#8A6914"
  vim.g.terminal_color_11 = "#7A5B0A"
  vim.g.terminal_color_4     = "#2E598E"
  vim.g.terminal_color_12 = "#204C83"
  vim.g.terminal_color_5     = "#644094"
  vim.g.terminal_color_13 = "#572F8C"
  vim.g.terminal_color_6     = "#25706C"
  vim.g.terminal_color_14 = "#18635F"
  vim.g.terminal_color_7     = "#5A636B"
  vim.g.terminal_color_15 = "#454E56"
end

M.setup()
return M
