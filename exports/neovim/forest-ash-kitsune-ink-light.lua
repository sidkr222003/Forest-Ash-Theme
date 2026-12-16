-- Forest Ash Theme — Neovim/Vim Lua Colorscheme
-- Generated: 2026-12-16
-- Usage: place in ~/.config/nvim/colors/forest-ash.lua
--        then add  vim.cmd("colorscheme forest-ash")  to your init.lua
-- Compatible with: Neovim 0.8+, Vim 9+ (via vim.api shim)

local M = {}

M.colors = {
  bg        = "#F8F6F6",
  fg        = "#3D342C",
  accent    = "#965024",
  ui_bg     = "#F1EEEC",
  selection = "#E2D2C8",
  comment   = "#7D6553",
  keyword   = "#864B24",
  string    = "#82522C",
  func      = "#654426",
  type      = "#6D4729",
  number    = "#7A4E26",
  variable  = "#3C332A",
}

function M.setup()
  vim.o.background = "light"
  vim.cmd("highlight clear")
  if vim.fn.exists("syntax_on") then vim.cmd("syntax reset") end
  vim.g.colors_name = "Forest Ash Kitsune Ink Light"

  -- ── Highlights ─────────────────────────────────────────────────────────────
  vim.api.nvim_set_hl(0, "Normal", { fg = "#3D342C", bg = "#F8F6F6" })
  vim.api.nvim_set_hl(0, "NormalFloat", { fg = "#3D342C", bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "NormalNC", { fg = "#3D342Ccc", bg = "#F8F6F6" })
  vim.api.nvim_set_hl(0, "CursorLine", { bg = "#F8F6F630" })
  vim.api.nvim_set_hl(0, "CursorLineNr", { fg = "#3D342C", bold = true })
  vim.api.nvim_set_hl(0, "LineNr", { fg = "#77685D" })
  vim.api.nvim_set_hl(0, "Visual", { bg = "#E2D2C8" })
  vim.api.nvim_set_hl(0, "VisualNOS", { bg = "#E2D2C8" })
  vim.api.nvim_set_hl(0, "Search", { fg = "#F8F6F6", bg = "#965024" })
  vim.api.nvim_set_hl(0, "IncSearch", { fg = "#F8F6F6", bg = "#864B24" })
  vim.api.nvim_set_hl(0, "MatchParen", { fg = "#965024", bold = true })
  vim.api.nvim_set_hl(0, "StatusLine", { fg = "#3D342C", bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "StatusLineNC", { fg = "#3D342C88", bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "TabLine", { fg = "#3D342C88", bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "TabLineSel", { fg = "#3D342C", bg = "#F8F6F6" })
  vim.api.nvim_set_hl(0, "TabLineFill", { bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "WinSeparator", { fg = "#D6D2CF" })
  vim.api.nvim_set_hl(0, "VertSplit", { fg = "#D6D2CF" })
  vim.api.nvim_set_hl(0, "Pmenu", { fg = "#3D342C", bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "PmenuSel", { fg = "#F8F6F6", bg = "#965024" })
  vim.api.nvim_set_hl(0, "PmenuSbar", { bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "PmenuThumb", { bg = "#965024" })
  vim.api.nvim_set_hl(0, "SignColumn", { bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "FoldColumn", { fg = "#7D6553", bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "Folded", { fg = "#7D6553", bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "ErrorMsg", { fg = "#82522C" })
  vim.api.nvim_set_hl(0, "WarningMsg", { fg = "#7A4E26" })
  vim.api.nvim_set_hl(0, "Question", { fg = "#654426" })
  vim.api.nvim_set_hl(0, "MoreMsg", { fg = "#654426" })
  vim.api.nvim_set_hl(0, "DiffAdd", { bg = "#7A4E2630" })
  vim.api.nvim_set_hl(0, "DiffChange", { bg = "#96502430" })
  vim.api.nvim_set_hl(0, "DiffDelete", { bg = "#82522C30" })
  vim.api.nvim_set_hl(0, "DiffText", { bg = "#96502460" })
  vim.api.nvim_set_hl(0, "Comment", { fg = "#7D6553", italic = true })
  vim.api.nvim_set_hl(0, "Keyword", { fg = "#864B24", bold = true })
  vim.api.nvim_set_hl(0, "Statement", { fg = "#864B24" })
  vim.api.nvim_set_hl(0, "Conditional", { fg = "#864B24" })
  vim.api.nvim_set_hl(0, "Repeat", { fg = "#864B24" })
  vim.api.nvim_set_hl(0, "Operator", { fg = "#3D342C" })
  vim.api.nvim_set_hl(0, "String", { fg = "#82522C" })
  vim.api.nvim_set_hl(0, "Number", { fg = "#7A4E26" })
  vim.api.nvim_set_hl(0, "Float", { fg = "#7A4E26" })
  vim.api.nvim_set_hl(0, "Boolean", { fg = "#7A4E26" })
  vim.api.nvim_set_hl(0, "Identifier", { fg = "#3C332A" })
  vim.api.nvim_set_hl(0, "Function", { fg = "#654426" })
  vim.api.nvim_set_hl(0, "Type", { fg = "#6D4729" })
  vim.api.nvim_set_hl(0, "TypeDef", { fg = "#6D4729" })
  vim.api.nvim_set_hl(0, "StorageClass", { fg = "#864B24" })
  vim.api.nvim_set_hl(0, "Structure", { fg = "#6D4729" })
  vim.api.nvim_set_hl(0, "Constant", { fg = "#7A4E26" })
  vim.api.nvim_set_hl(0, "PreProc", { fg = "#864B24" })
  vim.api.nvim_set_hl(0, "Include", { fg = "#864B24" })
  vim.api.nvim_set_hl(0, "Define", { fg = "#864B24" })
  vim.api.nvim_set_hl(0, "Macro", { fg = "#965024" })
  vim.api.nvim_set_hl(0, "Special", { fg = "#965024" })
  vim.api.nvim_set_hl(0, "Delimiter", { fg = "#3D342C" })
  vim.api.nvim_set_hl(0, "Tag", { fg = "#864B24" })
  vim.api.nvim_set_hl(0, "Error", { fg = "#82522C", bold = true })
  vim.api.nvim_set_hl(0, "Todo", { fg = "#F8F6F6", bg = "#965024", bold = true })
  vim.api.nvim_set_hl(0, "DiagnosticError", { fg = "#82522C" })
  vim.api.nvim_set_hl(0, "DiagnosticWarn", { fg = "#7A4E26" })
  vim.api.nvim_set_hl(0, "DiagnosticInfo", { fg = "#654426" })
  vim.api.nvim_set_hl(0, "DiagnosticHint", { fg = "#7D6553" })
  vim.api.nvim_set_hl(0, "DiagnosticUnderlineError", { sp = "#82522C", underline = true })
  vim.api.nvim_set_hl(0, "DiagnosticUnderlineWarn", { sp = "#7A4E26", underline = true })
  vim.api.nvim_set_hl(0, "@comment", { fg = "#7D6553", italic = true })
  vim.api.nvim_set_hl(0, "@keyword", { fg = "#864B24", bold = true })
  vim.api.nvim_set_hl(0, "@string", { fg = "#82522C" })
  vim.api.nvim_set_hl(0, "@number", { fg = "#7A4E26" })
  vim.api.nvim_set_hl(0, "@float", { fg = "#7A4E26" })
  vim.api.nvim_set_hl(0, "@function", { fg = "#654426" })
  vim.api.nvim_set_hl(0, "@function.call", { fg = "#654426" })
  vim.api.nvim_set_hl(0, "@method", { fg = "#654426" })
  vim.api.nvim_set_hl(0, "@method.call", { fg = "#654426" })
  vim.api.nvim_set_hl(0, "@type", { fg = "#6D4729" })
  vim.api.nvim_set_hl(0, "@type.builtin", { fg = "#6D4729" })
  vim.api.nvim_set_hl(0, "@variable", { fg = "#3C332A" })
  vim.api.nvim_set_hl(0, "@parameter", { fg = "#3C332A", italic = true })
  vim.api.nvim_set_hl(0, "@property", { fg = "#3C332A" })
  vim.api.nvim_set_hl(0, "@constant", { fg = "#7A4E26" })
  vim.api.nvim_set_hl(0, "@constructor", { fg = "#6D4729" })
  vim.api.nvim_set_hl(0, "@punctuation.bracket", { fg = "#3D342C" })
  vim.api.nvim_set_hl(0, "@punctuation.delimiter", { fg = "#3D342C" })
  vim.api.nvim_set_hl(0, "@tag", { fg = "#864B24" })
  vim.api.nvim_set_hl(0, "@tag.attribute", { fg = "#3C332A" })
  vim.api.nvim_set_hl(0, "@tag.delimiter", { fg = "#3D342C" })

  -- ── Terminal colors ────────────────────────────────────────────────────────
  vim.g.terminal_color_0     = "#353C42"
  vim.g.terminal_color_8 = "#5C666E"
  vim.g.terminal_color_1     = "#B04632"
  vim.g.terminal_color_9 = "#A63722"
  vim.g.terminal_color_2     = "#4D7029"
  vim.g.terminal_color_10 = "#40641C"
  vim.g.terminal_color_3     = "#8A6414"
  vim.g.terminal_color_11 = "#7A560A"
  vim.g.terminal_color_4     = "#2E638A"
  vim.g.terminal_color_12 = "#20567F"
  vim.g.terminal_color_5     = "#7B3C8E"
  vim.g.terminal_color_13 = "#702C85"
  vim.g.terminal_color_6     = "#237573"
  vim.g.terminal_color_14 = "#176866"
  vim.g.terminal_color_7     = "#5A636B"
  vim.g.terminal_color_15 = "#454E56"
end

M.setup()
return M
