-- Forest Ash Theme — Neovim/Vim Lua Colorscheme
-- Generated: 2026-12-16
-- Usage: place in ~/.config/nvim/colors/forest-ash.lua
--        then add  vim.cmd("colorscheme forest-ash")  to your init.lua
-- Compatible with: Neovim 0.8+, Vim 9+ (via vim.api shim)

local M = {}

M.colors = {
  bg        = "#F8F6F8",
  fg        = "#3E2C36",
  accent    = "#8E2D5B",
  ui_bg     = "#F1EDF0",
  selection = "#E1CAD6",
  comment   = "#7E5A6E",
  keyword   = "#862857",
  string    = "#863259",
  func      = "#65294A",
  type      = "#6D2C49",
  number    = "#7A2950",
  variable  = "#3C2A34",
}

function M.setup()
  vim.o.background = "light"
  vim.cmd("highlight clear")
  if vim.fn.exists("syntax_on") then vim.cmd("syntax reset") end
  vim.g.colors_name = "Forest Ash Sakura Charcoal Light"

  -- ── Highlights ─────────────────────────────────────────────────────────────
  vim.api.nvim_set_hl(0, "Normal", { fg = "#3E2C36", bg = "#F8F6F8" })
  vim.api.nvim_set_hl(0, "NormalFloat", { fg = "#3E2C36", bg = "#F1EDF0" })
  vim.api.nvim_set_hl(0, "NormalNC", { fg = "#3E2C36cc", bg = "#F8F6F8" })
  vim.api.nvim_set_hl(0, "CursorLine", { bg = "#F8F6F830" })
  vim.api.nvim_set_hl(0, "CursorLineNr", { fg = "#3E2C36", bold = true })
  vim.api.nvim_set_hl(0, "LineNr", { fg = "#7B6370" })
  vim.api.nvim_set_hl(0, "Visual", { bg = "#E1CAD6" })
  vim.api.nvim_set_hl(0, "VisualNOS", { bg = "#E1CAD6" })
  vim.api.nvim_set_hl(0, "Search", { fg = "#F8F6F8", bg = "#8E2D5B" })
  vim.api.nvim_set_hl(0, "IncSearch", { fg = "#F8F6F8", bg = "#862857" })
  vim.api.nvim_set_hl(0, "MatchParen", { fg = "#8E2D5B", bold = true })
  vim.api.nvim_set_hl(0, "StatusLine", { fg = "#3E2C36", bg = "#F1EDF0" })
  vim.api.nvim_set_hl(0, "StatusLineNC", { fg = "#3E2C3688", bg = "#F1EDF0" })
  vim.api.nvim_set_hl(0, "TabLine", { fg = "#3E2C3688", bg = "#F1EDF0" })
  vim.api.nvim_set_hl(0, "TabLineSel", { fg = "#3E2C36", bg = "#F8F6F8" })
  vim.api.nvim_set_hl(0, "TabLineFill", { bg = "#F1EDF0" })
  vim.api.nvim_set_hl(0, "WinSeparator", { fg = "#D6D0D4" })
  vim.api.nvim_set_hl(0, "VertSplit", { fg = "#D6D0D4" })
  vim.api.nvim_set_hl(0, "Pmenu", { fg = "#3E2C36", bg = "#F1EDF0" })
  vim.api.nvim_set_hl(0, "PmenuSel", { fg = "#F8F6F8", bg = "#8E2D5B" })
  vim.api.nvim_set_hl(0, "PmenuSbar", { bg = "#F1EDF0" })
  vim.api.nvim_set_hl(0, "PmenuThumb", { bg = "#8E2D5B" })
  vim.api.nvim_set_hl(0, "SignColumn", { bg = "#F1EDF0" })
  vim.api.nvim_set_hl(0, "FoldColumn", { fg = "#7E5A6E", bg = "#F1EDF0" })
  vim.api.nvim_set_hl(0, "Folded", { fg = "#7E5A6E", bg = "#F1EDF0" })
  vim.api.nvim_set_hl(0, "ErrorMsg", { fg = "#863259" })
  vim.api.nvim_set_hl(0, "WarningMsg", { fg = "#7A2950" })
  vim.api.nvim_set_hl(0, "Question", { fg = "#65294A" })
  vim.api.nvim_set_hl(0, "MoreMsg", { fg = "#65294A" })
  vim.api.nvim_set_hl(0, "DiffAdd", { bg = "#7A295030" })
  vim.api.nvim_set_hl(0, "DiffChange", { bg = "#8E2D5B30" })
  vim.api.nvim_set_hl(0, "DiffDelete", { bg = "#86325930" })
  vim.api.nvim_set_hl(0, "DiffText", { bg = "#8E2D5B60" })
  vim.api.nvim_set_hl(0, "Comment", { fg = "#7E5A6E", italic = true })
  vim.api.nvim_set_hl(0, "Keyword", { fg = "#862857", bold = true })
  vim.api.nvim_set_hl(0, "Statement", { fg = "#862857" })
  vim.api.nvim_set_hl(0, "Conditional", { fg = "#862857" })
  vim.api.nvim_set_hl(0, "Repeat", { fg = "#862857" })
  vim.api.nvim_set_hl(0, "Operator", { fg = "#3E2C36" })
  vim.api.nvim_set_hl(0, "String", { fg = "#863259" })
  vim.api.nvim_set_hl(0, "Number", { fg = "#7A2950" })
  vim.api.nvim_set_hl(0, "Float", { fg = "#7A2950" })
  vim.api.nvim_set_hl(0, "Boolean", { fg = "#7A2950" })
  vim.api.nvim_set_hl(0, "Identifier", { fg = "#3C2A34" })
  vim.api.nvim_set_hl(0, "Function", { fg = "#65294A" })
  vim.api.nvim_set_hl(0, "Type", { fg = "#6D2C49" })
  vim.api.nvim_set_hl(0, "TypeDef", { fg = "#6D2C49" })
  vim.api.nvim_set_hl(0, "StorageClass", { fg = "#862857" })
  vim.api.nvim_set_hl(0, "Structure", { fg = "#6D2C49" })
  vim.api.nvim_set_hl(0, "Constant", { fg = "#7A2950" })
  vim.api.nvim_set_hl(0, "PreProc", { fg = "#862857" })
  vim.api.nvim_set_hl(0, "Include", { fg = "#862857" })
  vim.api.nvim_set_hl(0, "Define", { fg = "#862857" })
  vim.api.nvim_set_hl(0, "Macro", { fg = "#8E2D5B" })
  vim.api.nvim_set_hl(0, "Special", { fg = "#8E2D5B" })
  vim.api.nvim_set_hl(0, "Delimiter", { fg = "#3E2C36" })
  vim.api.nvim_set_hl(0, "Tag", { fg = "#862857" })
  vim.api.nvim_set_hl(0, "Error", { fg = "#863259", bold = true })
  vim.api.nvim_set_hl(0, "Todo", { fg = "#F8F6F8", bg = "#8E2D5B", bold = true })
  vim.api.nvim_set_hl(0, "DiagnosticError", { fg = "#863259" })
  vim.api.nvim_set_hl(0, "DiagnosticWarn", { fg = "#7A2950" })
  vim.api.nvim_set_hl(0, "DiagnosticInfo", { fg = "#65294A" })
  vim.api.nvim_set_hl(0, "DiagnosticHint", { fg = "#7E5A6E" })
  vim.api.nvim_set_hl(0, "DiagnosticUnderlineError", { sp = "#863259", underline = true })
  vim.api.nvim_set_hl(0, "DiagnosticUnderlineWarn", { sp = "#7A2950", underline = true })
  vim.api.nvim_set_hl(0, "@comment", { fg = "#7E5A6E", italic = true })
  vim.api.nvim_set_hl(0, "@keyword", { fg = "#862857", bold = true })
  vim.api.nvim_set_hl(0, "@string", { fg = "#863259" })
  vim.api.nvim_set_hl(0, "@number", { fg = "#7A2950" })
  vim.api.nvim_set_hl(0, "@float", { fg = "#7A2950" })
  vim.api.nvim_set_hl(0, "@function", { fg = "#65294A" })
  vim.api.nvim_set_hl(0, "@function.call", { fg = "#65294A" })
  vim.api.nvim_set_hl(0, "@method", { fg = "#65294A" })
  vim.api.nvim_set_hl(0, "@method.call", { fg = "#65294A" })
  vim.api.nvim_set_hl(0, "@type", { fg = "#6D2C49" })
  vim.api.nvim_set_hl(0, "@type.builtin", { fg = "#6D2C49" })
  vim.api.nvim_set_hl(0, "@variable", { fg = "#3C2A34" })
  vim.api.nvim_set_hl(0, "@parameter", { fg = "#3C2A34", italic = true })
  vim.api.nvim_set_hl(0, "@property", { fg = "#3C2A34" })
  vim.api.nvim_set_hl(0, "@constant", { fg = "#7A2950" })
  vim.api.nvim_set_hl(0, "@constructor", { fg = "#6D2C49" })
  vim.api.nvim_set_hl(0, "@punctuation.bracket", { fg = "#3E2C36" })
  vim.api.nvim_set_hl(0, "@punctuation.delimiter", { fg = "#3E2C36" })
  vim.api.nvim_set_hl(0, "@tag", { fg = "#862857" })
  vim.api.nvim_set_hl(0, "@tag.attribute", { fg = "#3C2A34" })
  vim.api.nvim_set_hl(0, "@tag.delimiter", { fg = "#3E2C36" })

  -- ── Terminal colors ────────────────────────────────────────────────────────
  vim.g.terminal_color_0     = "#353C42"
  vim.g.terminal_color_8 = "#5C666E"
  vim.g.terminal_color_1     = "#B0344B"
  vim.g.terminal_color_9 = "#A6243C"
  vim.g.terminal_color_2     = "#287243"
  vim.g.terminal_color_10 = "#1B6636"
  vim.g.terminal_color_3     = "#8A6514"
  vim.g.terminal_color_11 = "#7A570A"
  vim.g.terminal_color_4     = "#30568F"
  vim.g.terminal_color_12 = "#214984"
  vim.g.terminal_color_5     = "#783E94"
  vim.g.terminal_color_13 = "#6D2D8B"
  vim.g.terminal_color_6     = "#257075"
  vim.g.terminal_color_14 = "#186368"
  vim.g.terminal_color_7     = "#5A636B"
  vim.g.terminal_color_15 = "#454E56"
end

M.setup()
return M
