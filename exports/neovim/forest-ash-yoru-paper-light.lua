-- Forest Ash Theme — Neovim/Vim Lua Colorscheme
-- Generated: 2026-12-16
-- Usage: place in ~/.config/nvim/colors/forest-ash.lua
--        then add  vim.cmd("colorscheme forest-ash")  to your init.lua
-- Compatible with: Neovim 0.8+, Vim 9+ (via vim.api shim)

local M = {}

M.colors = {
  bg        = "#F6F7F8",
  fg        = "#2B382D",
  accent    = "#236B52",
  ui_bg     = "#EDF0F2",
  selection = "#C8D8D4",
  comment   = "#5C7B73",
  keyword   = "#207250",
  string    = "#257054",
  func      = "#235B40",
  type      = "#276148",
  number    = "#226950",
  variable  = "#2A3C2A",
}

function M.setup()
  vim.o.background = "light"
  vim.cmd("highlight clear")
  if vim.fn.exists("syntax_on") then vim.cmd("syntax reset") end
  vim.g.colors_name = "Forest Ash Yoru Paper Light"

  -- ── Highlights ─────────────────────────────────────────────────────────────
  vim.api.nvim_set_hl(0, "Normal", { fg = "#2B382D", bg = "#F6F7F8" })
  vim.api.nvim_set_hl(0, "NormalFloat", { fg = "#2B382D", bg = "#EDF0F2" })
  vim.api.nvim_set_hl(0, "NormalNC", { fg = "#2B382Dcc", bg = "#F6F7F8" })
  vim.api.nvim_set_hl(0, "CursorLine", { bg = "#F6F7F830" })
  vim.api.nvim_set_hl(0, "CursorLineNr", { fg = "#2B382D", bold = true })
  vim.api.nvim_set_hl(0, "LineNr", { fg = "#5B7067" })
  vim.api.nvim_set_hl(0, "Visual", { bg = "#C8D8D4" })
  vim.api.nvim_set_hl(0, "VisualNOS", { bg = "#C8D8D4" })
  vim.api.nvim_set_hl(0, "Search", { fg = "#F6F7F8", bg = "#236B52" })
  vim.api.nvim_set_hl(0, "IncSearch", { fg = "#F6F7F8", bg = "#207250" })
  vim.api.nvim_set_hl(0, "MatchParen", { fg = "#236B52", bold = true })
  vim.api.nvim_set_hl(0, "StatusLine", { fg = "#2B382D", bg = "#EDF0F2" })
  vim.api.nvim_set_hl(0, "StatusLineNC", { fg = "#2B382D88", bg = "#EDF0F2" })
  vim.api.nvim_set_hl(0, "TabLine", { fg = "#2B382D88", bg = "#EDF0F2" })
  vim.api.nvim_set_hl(0, "TabLineSel", { fg = "#2B382D", bg = "#F6F7F8" })
  vim.api.nvim_set_hl(0, "TabLineFill", { bg = "#EDF0F2" })
  vim.api.nvim_set_hl(0, "WinSeparator", { fg = "#D0D4D4" })
  vim.api.nvim_set_hl(0, "VertSplit", { fg = "#D0D4D4" })
  vim.api.nvim_set_hl(0, "Pmenu", { fg = "#2B382D", bg = "#EDF0F2" })
  vim.api.nvim_set_hl(0, "PmenuSel", { fg = "#F6F7F8", bg = "#236B52" })
  vim.api.nvim_set_hl(0, "PmenuSbar", { bg = "#EDF0F2" })
  vim.api.nvim_set_hl(0, "PmenuThumb", { bg = "#236B52" })
  vim.api.nvim_set_hl(0, "SignColumn", { bg = "#EDF0F2" })
  vim.api.nvim_set_hl(0, "FoldColumn", { fg = "#5C7B73", bg = "#EDF0F2" })
  vim.api.nvim_set_hl(0, "Folded", { fg = "#5C7B73", bg = "#EDF0F2" })
  vim.api.nvim_set_hl(0, "ErrorMsg", { fg = "#257054" })
  vim.api.nvim_set_hl(0, "WarningMsg", { fg = "#226950" })
  vim.api.nvim_set_hl(0, "Question", { fg = "#235B40" })
  vim.api.nvim_set_hl(0, "MoreMsg", { fg = "#235B40" })
  vim.api.nvim_set_hl(0, "DiffAdd", { bg = "#22695030" })
  vim.api.nvim_set_hl(0, "DiffChange", { bg = "#236B5230" })
  vim.api.nvim_set_hl(0, "DiffDelete", { bg = "#25705430" })
  vim.api.nvim_set_hl(0, "DiffText", { bg = "#236B5260" })
  vim.api.nvim_set_hl(0, "Comment", { fg = "#5C7B73", italic = true })
  vim.api.nvim_set_hl(0, "Keyword", { fg = "#207250", bold = true })
  vim.api.nvim_set_hl(0, "Statement", { fg = "#207250" })
  vim.api.nvim_set_hl(0, "Conditional", { fg = "#207250" })
  vim.api.nvim_set_hl(0, "Repeat", { fg = "#207250" })
  vim.api.nvim_set_hl(0, "Operator", { fg = "#2B382D" })
  vim.api.nvim_set_hl(0, "String", { fg = "#257054" })
  vim.api.nvim_set_hl(0, "Number", { fg = "#226950" })
  vim.api.nvim_set_hl(0, "Float", { fg = "#226950" })
  vim.api.nvim_set_hl(0, "Boolean", { fg = "#226950" })
  vim.api.nvim_set_hl(0, "Identifier", { fg = "#2A3C2A" })
  vim.api.nvim_set_hl(0, "Function", { fg = "#235B40" })
  vim.api.nvim_set_hl(0, "Type", { fg = "#276148" })
  vim.api.nvim_set_hl(0, "TypeDef", { fg = "#276148" })
  vim.api.nvim_set_hl(0, "StorageClass", { fg = "#207250" })
  vim.api.nvim_set_hl(0, "Structure", { fg = "#276148" })
  vim.api.nvim_set_hl(0, "Constant", { fg = "#226950" })
  vim.api.nvim_set_hl(0, "PreProc", { fg = "#207250" })
  vim.api.nvim_set_hl(0, "Include", { fg = "#207250" })
  vim.api.nvim_set_hl(0, "Define", { fg = "#207250" })
  vim.api.nvim_set_hl(0, "Macro", { fg = "#236B52" })
  vim.api.nvim_set_hl(0, "Special", { fg = "#236B52" })
  vim.api.nvim_set_hl(0, "Delimiter", { fg = "#2B382D" })
  vim.api.nvim_set_hl(0, "Tag", { fg = "#207250" })
  vim.api.nvim_set_hl(0, "Error", { fg = "#257054", bold = true })
  vim.api.nvim_set_hl(0, "Todo", { fg = "#F6F7F8", bg = "#236B52", bold = true })
  vim.api.nvim_set_hl(0, "DiagnosticError", { fg = "#257054" })
  vim.api.nvim_set_hl(0, "DiagnosticWarn", { fg = "#226950" })
  vim.api.nvim_set_hl(0, "DiagnosticInfo", { fg = "#235B40" })
  vim.api.nvim_set_hl(0, "DiagnosticHint", { fg = "#5C7B73" })
  vim.api.nvim_set_hl(0, "DiagnosticUnderlineError", { sp = "#257054", underline = true })
  vim.api.nvim_set_hl(0, "DiagnosticUnderlineWarn", { sp = "#226950", underline = true })
  vim.api.nvim_set_hl(0, "@comment", { fg = "#5C7B73", italic = true })
  vim.api.nvim_set_hl(0, "@keyword", { fg = "#207250", bold = true })
  vim.api.nvim_set_hl(0, "@string", { fg = "#257054" })
  vim.api.nvim_set_hl(0, "@number", { fg = "#226950" })
  vim.api.nvim_set_hl(0, "@float", { fg = "#226950" })
  vim.api.nvim_set_hl(0, "@function", { fg = "#235B40" })
  vim.api.nvim_set_hl(0, "@function.call", { fg = "#235B40" })
  vim.api.nvim_set_hl(0, "@method", { fg = "#235B40" })
  vim.api.nvim_set_hl(0, "@method.call", { fg = "#235B40" })
  vim.api.nvim_set_hl(0, "@type", { fg = "#276148" })
  vim.api.nvim_set_hl(0, "@type.builtin", { fg = "#276148" })
  vim.api.nvim_set_hl(0, "@variable", { fg = "#2A3C2A" })
  vim.api.nvim_set_hl(0, "@parameter", { fg = "#2A3C2A", italic = true })
  vim.api.nvim_set_hl(0, "@property", { fg = "#2A3C2A" })
  vim.api.nvim_set_hl(0, "@constant", { fg = "#226950" })
  vim.api.nvim_set_hl(0, "@constructor", { fg = "#276148" })
  vim.api.nvim_set_hl(0, "@punctuation.bracket", { fg = "#2B382D" })
  vim.api.nvim_set_hl(0, "@punctuation.delimiter", { fg = "#2B382D" })
  vim.api.nvim_set_hl(0, "@tag", { fg = "#207250" })
  vim.api.nvim_set_hl(0, "@tag.attribute", { fg = "#2A3C2A" })
  vim.api.nvim_set_hl(0, "@tag.delimiter", { fg = "#2B382D" })

  -- ── Terminal colors ────────────────────────────────────────────────────────
  vim.g.terminal_color_0     = "#353C42"
  vim.g.terminal_color_8 = "#5C666E"
  vim.g.terminal_color_1     = "#B3363A"
  vim.g.terminal_color_9 = "#AA262A"
  vim.g.terminal_color_2     = "#26734D"
  vim.g.terminal_color_10 = "#196640"
  vim.g.terminal_color_3     = "#8A6914"
  vim.g.terminal_color_11 = "#7A5B0A"
  vim.g.terminal_color_4     = "#2B648A"
  vim.g.terminal_color_12 = "#1D577E"
  vim.g.terminal_color_5     = "#6E3D91"
  vim.g.terminal_color_13 = "#622C88"
  vim.g.terminal_color_6     = "#21756B"
  vim.g.terminal_color_14 = "#15675E"
  vim.g.terminal_color_7     = "#5A636B"
  vim.g.terminal_color_15 = "#454E56"
end

M.setup()
return M
