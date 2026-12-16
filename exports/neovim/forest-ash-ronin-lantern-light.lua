-- Forest Ash Theme — Neovim/Vim Lua Colorscheme
-- Generated: 2026-12-16
-- Usage: place in ~/.config/nvim/colors/forest-ash.lua
--        then add  vim.cmd("colorscheme forest-ash")  to your init.lua
-- Compatible with: Neovim 0.8+, Vim 9+ (via vim.api shim)

local M = {}

M.colors = {
  bg        = "#F8F7F6",
  fg        = "#423428",
  accent    = "#965622",
  ui_bg     = "#F1EEEC",
  selection = "#E2D4C7",
  comment   = "#7E6753",
  keyword   = "#865125",
  string    = "#82572C",
  func      = "#654626",
  type      = "#6D4C29",
  number    = "#7A5026",
  variable  = "#3C332A",
}

function M.setup()
  vim.o.background = "light"
  vim.cmd("highlight clear")
  if vim.fn.exists("syntax_on") then vim.cmd("syntax reset") end
  vim.g.colors_name = "Forest Ash Ronin Lantern Light"

  -- ── Highlights ─────────────────────────────────────────────────────────────
  vim.api.nvim_set_hl(0, "Normal", { fg = "#423428", bg = "#F8F7F6" })
  vim.api.nvim_set_hl(0, "NormalFloat", { fg = "#423428", bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "NormalNC", { fg = "#423428cc", bg = "#F8F7F6" })
  vim.api.nvim_set_hl(0, "CursorLine", { bg = "#F8F7F630" })
  vim.api.nvim_set_hl(0, "CursorLineNr", { fg = "#423428", bold = true })
  vim.api.nvim_set_hl(0, "LineNr", { fg = "#7A6859" })
  vim.api.nvim_set_hl(0, "Visual", { bg = "#E2D4C7" })
  vim.api.nvim_set_hl(0, "VisualNOS", { bg = "#E2D4C7" })
  vim.api.nvim_set_hl(0, "Search", { fg = "#F8F7F6", bg = "#965622" })
  vim.api.nvim_set_hl(0, "IncSearch", { fg = "#F8F7F6", bg = "#865125" })
  vim.api.nvim_set_hl(0, "MatchParen", { fg = "#965622", bold = true })
  vim.api.nvim_set_hl(0, "StatusLine", { fg = "#423428", bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "StatusLineNC", { fg = "#42342888", bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "TabLine", { fg = "#42342888", bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "TabLineSel", { fg = "#423428", bg = "#F8F7F6" })
  vim.api.nvim_set_hl(0, "TabLineFill", { bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "WinSeparator", { fg = "#D7D2CF" })
  vim.api.nvim_set_hl(0, "VertSplit", { fg = "#D7D2CF" })
  vim.api.nvim_set_hl(0, "Pmenu", { fg = "#423428", bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "PmenuSel", { fg = "#F8F7F6", bg = "#965622" })
  vim.api.nvim_set_hl(0, "PmenuSbar", { bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "PmenuThumb", { bg = "#965622" })
  vim.api.nvim_set_hl(0, "SignColumn", { bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "FoldColumn", { fg = "#7E6753", bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "Folded", { fg = "#7E6753", bg = "#F1EEEC" })
  vim.api.nvim_set_hl(0, "ErrorMsg", { fg = "#82572C" })
  vim.api.nvim_set_hl(0, "WarningMsg", { fg = "#7A5026" })
  vim.api.nvim_set_hl(0, "Question", { fg = "#654626" })
  vim.api.nvim_set_hl(0, "MoreMsg", { fg = "#654626" })
  vim.api.nvim_set_hl(0, "DiffAdd", { bg = "#7A502630" })
  vim.api.nvim_set_hl(0, "DiffChange", { bg = "#96562230" })
  vim.api.nvim_set_hl(0, "DiffDelete", { bg = "#82572C30" })
  vim.api.nvim_set_hl(0, "DiffText", { bg = "#96562260" })
  vim.api.nvim_set_hl(0, "Comment", { fg = "#7E6753", italic = true })
  vim.api.nvim_set_hl(0, "Keyword", { fg = "#865125", bold = true })
  vim.api.nvim_set_hl(0, "Statement", { fg = "#865125" })
  vim.api.nvim_set_hl(0, "Conditional", { fg = "#865125" })
  vim.api.nvim_set_hl(0, "Repeat", { fg = "#865125" })
  vim.api.nvim_set_hl(0, "Operator", { fg = "#423428" })
  vim.api.nvim_set_hl(0, "String", { fg = "#82572C" })
  vim.api.nvim_set_hl(0, "Number", { fg = "#7A5026" })
  vim.api.nvim_set_hl(0, "Float", { fg = "#7A5026" })
  vim.api.nvim_set_hl(0, "Boolean", { fg = "#7A5026" })
  vim.api.nvim_set_hl(0, "Identifier", { fg = "#3C332A" })
  vim.api.nvim_set_hl(0, "Function", { fg = "#654626" })
  vim.api.nvim_set_hl(0, "Type", { fg = "#6D4C29" })
  vim.api.nvim_set_hl(0, "TypeDef", { fg = "#6D4C29" })
  vim.api.nvim_set_hl(0, "StorageClass", { fg = "#865125" })
  vim.api.nvim_set_hl(0, "Structure", { fg = "#6D4C29" })
  vim.api.nvim_set_hl(0, "Constant", { fg = "#7A5026" })
  vim.api.nvim_set_hl(0, "PreProc", { fg = "#865125" })
  vim.api.nvim_set_hl(0, "Include", { fg = "#865125" })
  vim.api.nvim_set_hl(0, "Define", { fg = "#865125" })
  vim.api.nvim_set_hl(0, "Macro", { fg = "#965622" })
  vim.api.nvim_set_hl(0, "Special", { fg = "#965622" })
  vim.api.nvim_set_hl(0, "Delimiter", { fg = "#423428" })
  vim.api.nvim_set_hl(0, "Tag", { fg = "#865125" })
  vim.api.nvim_set_hl(0, "Error", { fg = "#82572C", bold = true })
  vim.api.nvim_set_hl(0, "Todo", { fg = "#F8F7F6", bg = "#965622", bold = true })
  vim.api.nvim_set_hl(0, "DiagnosticError", { fg = "#82572C" })
  vim.api.nvim_set_hl(0, "DiagnosticWarn", { fg = "#7A5026" })
  vim.api.nvim_set_hl(0, "DiagnosticInfo", { fg = "#654626" })
  vim.api.nvim_set_hl(0, "DiagnosticHint", { fg = "#7E6753" })
  vim.api.nvim_set_hl(0, "DiagnosticUnderlineError", { sp = "#82572C", underline = true })
  vim.api.nvim_set_hl(0, "DiagnosticUnderlineWarn", { sp = "#7A5026", underline = true })
  vim.api.nvim_set_hl(0, "@comment", { fg = "#7E6753", italic = true })
  vim.api.nvim_set_hl(0, "@keyword", { fg = "#865125", bold = true })
  vim.api.nvim_set_hl(0, "@string", { fg = "#82572C" })
  vim.api.nvim_set_hl(0, "@number", { fg = "#7A5026" })
  vim.api.nvim_set_hl(0, "@float", { fg = "#7A5026" })
  vim.api.nvim_set_hl(0, "@function", { fg = "#654626" })
  vim.api.nvim_set_hl(0, "@function.call", { fg = "#654626" })
  vim.api.nvim_set_hl(0, "@method", { fg = "#654626" })
  vim.api.nvim_set_hl(0, "@method.call", { fg = "#654626" })
  vim.api.nvim_set_hl(0, "@type", { fg = "#6D4C29" })
  vim.api.nvim_set_hl(0, "@type.builtin", { fg = "#6D4C29" })
  vim.api.nvim_set_hl(0, "@variable", { fg = "#3C332A" })
  vim.api.nvim_set_hl(0, "@parameter", { fg = "#3C332A", italic = true })
  vim.api.nvim_set_hl(0, "@property", { fg = "#3C332A" })
  vim.api.nvim_set_hl(0, "@constant", { fg = "#7A5026" })
  vim.api.nvim_set_hl(0, "@constructor", { fg = "#6D4C29" })
  vim.api.nvim_set_hl(0, "@punctuation.bracket", { fg = "#423428" })
  vim.api.nvim_set_hl(0, "@punctuation.delimiter", { fg = "#423428" })
  vim.api.nvim_set_hl(0, "@tag", { fg = "#865125" })
  vim.api.nvim_set_hl(0, "@tag.attribute", { fg = "#3C332A" })
  vim.api.nvim_set_hl(0, "@tag.delimiter", { fg = "#423428" })

  -- ── Terminal colors ────────────────────────────────────────────────────────
  vim.g.terminal_color_0     = "#353C42"
  vim.g.terminal_color_8 = "#5C666E"
  vim.g.terminal_color_1     = "#B04632"
  vim.g.terminal_color_9 = "#A63722"
  vim.g.terminal_color_2     = "#4A6E29"
  vim.g.terminal_color_10 = "#3D621C"
  vim.g.terminal_color_3     = "#8A6514"
  vim.g.terminal_color_11 = "#7A570A"
  vim.g.terminal_color_4     = "#2F5E8E"
  vim.g.terminal_color_12 = "#205183"
  vim.g.terminal_color_5     = "#723F91"
  vim.g.terminal_color_13 = "#662E88"
  vim.g.terminal_color_6     = "#24736D"
  vim.g.terminal_color_14 = "#186660"
  vim.g.terminal_color_7     = "#5A636B"
  vim.g.terminal_color_15 = "#454E56"
end

M.setup()
return M
