-- Forest Ash Theme — Neovim/Vim Lua Colorscheme
-- Generated: 2026-12-16
-- Usage: place in ~/.config/nvim/colors/forest-ash.lua
--        then add  vim.cmd("colorscheme forest-ash")  to your init.lua
-- Compatible with: Neovim 0.8+, Vim 9+ (via vim.api shim)

local M = {}

M.colors = {
  bg        = "#F6F8F9",
  fg        = "#2B3940",
  accent    = "#1F6A85",
  ui_bg     = "#ECF0F3",
  selection = "#C7D9E0",
  comment   = "#597482",
  keyword   = "#226580",
  string    = "#286A7D",
  func      = "#235261",
  type      = "#275969",
  number    = "#246075",
  variable  = "#2A363C",
}

function M.setup()
  vim.o.background = "light"
  vim.cmd("highlight clear")
  if vim.fn.exists("syntax_on") then vim.cmd("syntax reset") end
  vim.g.colors_name = "Forest Ash Shoji Night Light"

  -- ── Highlights ─────────────────────────────────────────────────────────────
  vim.api.nvim_set_hl(0, "Normal", { fg = "#2B3940", bg = "#F6F8F9" })
  vim.api.nvim_set_hl(0, "NormalFloat", { fg = "#2B3940", bg = "#ECF0F3" })
  vim.api.nvim_set_hl(0, "NormalNC", { fg = "#2B3940cc", bg = "#F6F8F9" })
  vim.api.nvim_set_hl(0, "CursorLine", { bg = "#F6F8F930" })
  vim.api.nvim_set_hl(0, "CursorLineNr", { fg = "#2B3940", bold = true })
  vim.api.nvim_set_hl(0, "LineNr", { fg = "#5B6E78" })
  vim.api.nvim_set_hl(0, "Visual", { bg = "#C7D9E0" })
  vim.api.nvim_set_hl(0, "VisualNOS", { bg = "#C7D9E0" })
  vim.api.nvim_set_hl(0, "Search", { fg = "#F6F8F9", bg = "#1F6A85" })
  vim.api.nvim_set_hl(0, "IncSearch", { fg = "#F6F8F9", bg = "#226580" })
  vim.api.nvim_set_hl(0, "MatchParen", { fg = "#1F6A85", bold = true })
  vim.api.nvim_set_hl(0, "StatusLine", { fg = "#2B3940", bg = "#ECF0F3" })
  vim.api.nvim_set_hl(0, "StatusLineNC", { fg = "#2B394088", bg = "#ECF0F3" })
  vim.api.nvim_set_hl(0, "TabLine", { fg = "#2B394088", bg = "#ECF0F3" })
  vim.api.nvim_set_hl(0, "TabLineSel", { fg = "#2B3940", bg = "#F6F8F9" })
  vim.api.nvim_set_hl(0, "TabLineFill", { bg = "#ECF0F3" })
  vim.api.nvim_set_hl(0, "WinSeparator", { fg = "#CFD5D8" })
  vim.api.nvim_set_hl(0, "VertSplit", { fg = "#CFD5D8" })
  vim.api.nvim_set_hl(0, "Pmenu", { fg = "#2B3940", bg = "#ECF0F3" })
  vim.api.nvim_set_hl(0, "PmenuSel", { fg = "#F6F8F9", bg = "#1F6A85" })
  vim.api.nvim_set_hl(0, "PmenuSbar", { bg = "#ECF0F3" })
  vim.api.nvim_set_hl(0, "PmenuThumb", { bg = "#1F6A85" })
  vim.api.nvim_set_hl(0, "SignColumn", { bg = "#ECF0F3" })
  vim.api.nvim_set_hl(0, "FoldColumn", { fg = "#597482", bg = "#ECF0F3" })
  vim.api.nvim_set_hl(0, "Folded", { fg = "#597482", bg = "#ECF0F3" })
  vim.api.nvim_set_hl(0, "ErrorMsg", { fg = "#286A7D" })
  vim.api.nvim_set_hl(0, "WarningMsg", { fg = "#246075" })
  vim.api.nvim_set_hl(0, "Question", { fg = "#235261" })
  vim.api.nvim_set_hl(0, "MoreMsg", { fg = "#235261" })
  vim.api.nvim_set_hl(0, "DiffAdd", { bg = "#24607530" })
  vim.api.nvim_set_hl(0, "DiffChange", { bg = "#1F6A8530" })
  vim.api.nvim_set_hl(0, "DiffDelete", { bg = "#286A7D30" })
  vim.api.nvim_set_hl(0, "DiffText", { bg = "#1F6A8560" })
  vim.api.nvim_set_hl(0, "Comment", { fg = "#597482", italic = true })
  vim.api.nvim_set_hl(0, "Keyword", { fg = "#226580", bold = true })
  vim.api.nvim_set_hl(0, "Statement", { fg = "#226580" })
  vim.api.nvim_set_hl(0, "Conditional", { fg = "#226580" })
  vim.api.nvim_set_hl(0, "Repeat", { fg = "#226580" })
  vim.api.nvim_set_hl(0, "Operator", { fg = "#2B3940" })
  vim.api.nvim_set_hl(0, "String", { fg = "#286A7D" })
  vim.api.nvim_set_hl(0, "Number", { fg = "#246075" })
  vim.api.nvim_set_hl(0, "Float", { fg = "#246075" })
  vim.api.nvim_set_hl(0, "Boolean", { fg = "#246075" })
  vim.api.nvim_set_hl(0, "Identifier", { fg = "#2A363C" })
  vim.api.nvim_set_hl(0, "Function", { fg = "#235261" })
  vim.api.nvim_set_hl(0, "Type", { fg = "#275969" })
  vim.api.nvim_set_hl(0, "TypeDef", { fg = "#275969" })
  vim.api.nvim_set_hl(0, "StorageClass", { fg = "#226580" })
  vim.api.nvim_set_hl(0, "Structure", { fg = "#275969" })
  vim.api.nvim_set_hl(0, "Constant", { fg = "#246075" })
  vim.api.nvim_set_hl(0, "PreProc", { fg = "#226580" })
  vim.api.nvim_set_hl(0, "Include", { fg = "#226580" })
  vim.api.nvim_set_hl(0, "Define", { fg = "#226580" })
  vim.api.nvim_set_hl(0, "Macro", { fg = "#1F6A85" })
  vim.api.nvim_set_hl(0, "Special", { fg = "#1F6A85" })
  vim.api.nvim_set_hl(0, "Delimiter", { fg = "#2B3940" })
  vim.api.nvim_set_hl(0, "Tag", { fg = "#226580" })
  vim.api.nvim_set_hl(0, "Error", { fg = "#286A7D", bold = true })
  vim.api.nvim_set_hl(0, "Todo", { fg = "#F6F8F9", bg = "#1F6A85", bold = true })
  vim.api.nvim_set_hl(0, "DiagnosticError", { fg = "#286A7D" })
  vim.api.nvim_set_hl(0, "DiagnosticWarn", { fg = "#246075" })
  vim.api.nvim_set_hl(0, "DiagnosticInfo", { fg = "#235261" })
  vim.api.nvim_set_hl(0, "DiagnosticHint", { fg = "#597482" })
  vim.api.nvim_set_hl(0, "DiagnosticUnderlineError", { sp = "#286A7D", underline = true })
  vim.api.nvim_set_hl(0, "DiagnosticUnderlineWarn", { sp = "#246075", underline = true })
  vim.api.nvim_set_hl(0, "@comment", { fg = "#597482", italic = true })
  vim.api.nvim_set_hl(0, "@keyword", { fg = "#226580", bold = true })
  vim.api.nvim_set_hl(0, "@string", { fg = "#286A7D" })
  vim.api.nvim_set_hl(0, "@number", { fg = "#246075" })
  vim.api.nvim_set_hl(0, "@float", { fg = "#246075" })
  vim.api.nvim_set_hl(0, "@function", { fg = "#235261" })
  vim.api.nvim_set_hl(0, "@function.call", { fg = "#235261" })
  vim.api.nvim_set_hl(0, "@method", { fg = "#235261" })
  vim.api.nvim_set_hl(0, "@method.call", { fg = "#235261" })
  vim.api.nvim_set_hl(0, "@type", { fg = "#275969" })
  vim.api.nvim_set_hl(0, "@type.builtin", { fg = "#275969" })
  vim.api.nvim_set_hl(0, "@variable", { fg = "#2A363C" })
  vim.api.nvim_set_hl(0, "@parameter", { fg = "#2A363C", italic = true })
  vim.api.nvim_set_hl(0, "@property", { fg = "#2A363C" })
  vim.api.nvim_set_hl(0, "@constant", { fg = "#246075" })
  vim.api.nvim_set_hl(0, "@constructor", { fg = "#275969" })
  vim.api.nvim_set_hl(0, "@punctuation.bracket", { fg = "#2B3940" })
  vim.api.nvim_set_hl(0, "@punctuation.delimiter", { fg = "#2B3940" })
  vim.api.nvim_set_hl(0, "@tag", { fg = "#226580" })
  vim.api.nvim_set_hl(0, "@tag.attribute", { fg = "#2A363C" })
  vim.api.nvim_set_hl(0, "@tag.delimiter", { fg = "#2B3940" })

  -- ── Terminal colors ────────────────────────────────────────────────────────
  vim.g.terminal_color_0     = "#353C42"
  vim.g.terminal_color_8 = "#5C666E"
  vim.g.terminal_color_1     = "#B33642"
  vim.g.terminal_color_9 = "#AA2632"
  vim.g.terminal_color_2     = "#267354"
  vim.g.terminal_color_10 = "#196647"
  vim.g.terminal_color_3     = "#896B14"
  vim.g.terminal_color_11 = "#795D0A"
  vim.g.terminal_color_4     = "#2B6594"
  vim.g.terminal_color_12 = "#1D5889"
  vim.g.terminal_color_5     = "#5E4094"
  vim.g.terminal_color_13 = "#502F8C"
  vim.g.terminal_color_6     = "#21727D"
  vim.g.terminal_color_14 = "#15656F"
  vim.g.terminal_color_7     = "#5A636B"
  vim.g.terminal_color_15 = "#454E56"
end

M.setup()
return M
