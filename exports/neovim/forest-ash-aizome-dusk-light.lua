-- Forest Ash Theme — Neovim/Vim Lua Colorscheme
-- Generated: 2026-12-16
-- Usage: place in ~/.config/nvim/colors/forest-ash.lua
--        then add  vim.cmd("colorscheme forest-ash")  to your init.lua
-- Compatible with: Neovim 0.8+, Vim 9+ (via vim.api shim)

local M = {}

M.colors = {
  bg        = "#F5F7F9",
  fg        = "#243548",
  accent    = "#2B548E",
  ui_bg     = "#EBEFF4",
  selection = "#C9D3E2",
  comment   = "#5A6E87",
  keyword   = "#264C84",
  string    = "#2D4F82",
  func      = "#273F63",
  type      = "#2A436B",
  number    = "#274578",
  variable  = "#2A333C",
}

function M.setup()
  vim.o.background = "light"
  vim.cmd("highlight clear")
  if vim.fn.exists("syntax_on") then vim.cmd("syntax reset") end
  vim.g.colors_name = "Forest Ash Aizome Dusk Light"

  -- ── Highlights ─────────────────────────────────────────────────────────────
  vim.api.nvim_set_hl(0, "Normal", { fg = "#243548", bg = "#F5F7F9" })
  vim.api.nvim_set_hl(0, "NormalFloat", { fg = "#243548", bg = "#EBEFF4" })
  vim.api.nvim_set_hl(0, "NormalNC", { fg = "#243548cc", bg = "#F5F7F9" })
  vim.api.nvim_set_hl(0, "CursorLine", { bg = "#F5F7F930" })
  vim.api.nvim_set_hl(0, "CursorLineNr", { fg = "#243548", bold = true })
  vim.api.nvim_set_hl(0, "LineNr", { fg = "#5A6D83" })
  vim.api.nvim_set_hl(0, "Visual", { bg = "#C9D3E2" })
  vim.api.nvim_set_hl(0, "VisualNOS", { bg = "#C9D3E2" })
  vim.api.nvim_set_hl(0, "Search", { fg = "#F5F7F9", bg = "#2B548E" })
  vim.api.nvim_set_hl(0, "IncSearch", { fg = "#F5F7F9", bg = "#264C84" })
  vim.api.nvim_set_hl(0, "MatchParen", { fg = "#2B548E", bold = true })
  vim.api.nvim_set_hl(0, "StatusLine", { fg = "#243548", bg = "#EBEFF4" })
  vim.api.nvim_set_hl(0, "StatusLineNC", { fg = "#24354888", bg = "#EBEFF4" })
  vim.api.nvim_set_hl(0, "TabLine", { fg = "#24354888", bg = "#EBEFF4" })
  vim.api.nvim_set_hl(0, "TabLineSel", { fg = "#243548", bg = "#F5F7F9" })
  vim.api.nvim_set_hl(0, "TabLineFill", { bg = "#EBEFF4" })
  vim.api.nvim_set_hl(0, "WinSeparator", { fg = "#CDD3DA" })
  vim.api.nvim_set_hl(0, "VertSplit", { fg = "#CDD3DA" })
  vim.api.nvim_set_hl(0, "Pmenu", { fg = "#243548", bg = "#EBEFF4" })
  vim.api.nvim_set_hl(0, "PmenuSel", { fg = "#F5F7F9", bg = "#2B548E" })
  vim.api.nvim_set_hl(0, "PmenuSbar", { bg = "#EBEFF4" })
  vim.api.nvim_set_hl(0, "PmenuThumb", { bg = "#2B548E" })
  vim.api.nvim_set_hl(0, "SignColumn", { bg = "#EBEFF4" })
  vim.api.nvim_set_hl(0, "FoldColumn", { fg = "#5A6E87", bg = "#EBEFF4" })
  vim.api.nvim_set_hl(0, "Folded", { fg = "#5A6E87", bg = "#EBEFF4" })
  vim.api.nvim_set_hl(0, "ErrorMsg", { fg = "#2D4F82" })
  vim.api.nvim_set_hl(0, "WarningMsg", { fg = "#274578" })
  vim.api.nvim_set_hl(0, "Question", { fg = "#273F63" })
  vim.api.nvim_set_hl(0, "MoreMsg", { fg = "#273F63" })
  vim.api.nvim_set_hl(0, "DiffAdd", { bg = "#27457830" })
  vim.api.nvim_set_hl(0, "DiffChange", { bg = "#2B548E30" })
  vim.api.nvim_set_hl(0, "DiffDelete", { bg = "#2D4F8230" })
  vim.api.nvim_set_hl(0, "DiffText", { bg = "#2B548E60" })
  vim.api.nvim_set_hl(0, "Comment", { fg = "#5A6E87", italic = true })
  vim.api.nvim_set_hl(0, "Keyword", { fg = "#264C84", bold = true })
  vim.api.nvim_set_hl(0, "Statement", { fg = "#264C84" })
  vim.api.nvim_set_hl(0, "Conditional", { fg = "#264C84" })
  vim.api.nvim_set_hl(0, "Repeat", { fg = "#264C84" })
  vim.api.nvim_set_hl(0, "Operator", { fg = "#243548" })
  vim.api.nvim_set_hl(0, "String", { fg = "#2D4F82" })
  vim.api.nvim_set_hl(0, "Number", { fg = "#274578" })
  vim.api.nvim_set_hl(0, "Float", { fg = "#274578" })
  vim.api.nvim_set_hl(0, "Boolean", { fg = "#274578" })
  vim.api.nvim_set_hl(0, "Identifier", { fg = "#2A333C" })
  vim.api.nvim_set_hl(0, "Function", { fg = "#273F63" })
  vim.api.nvim_set_hl(0, "Type", { fg = "#2A436B" })
  vim.api.nvim_set_hl(0, "TypeDef", { fg = "#2A436B" })
  vim.api.nvim_set_hl(0, "StorageClass", { fg = "#264C84" })
  vim.api.nvim_set_hl(0, "Structure", { fg = "#2A436B" })
  vim.api.nvim_set_hl(0, "Constant", { fg = "#274578" })
  vim.api.nvim_set_hl(0, "PreProc", { fg = "#264C84" })
  vim.api.nvim_set_hl(0, "Include", { fg = "#264C84" })
  vim.api.nvim_set_hl(0, "Define", { fg = "#264C84" })
  vim.api.nvim_set_hl(0, "Macro", { fg = "#2B548E" })
  vim.api.nvim_set_hl(0, "Special", { fg = "#2B548E" })
  vim.api.nvim_set_hl(0, "Delimiter", { fg = "#243548" })
  vim.api.nvim_set_hl(0, "Tag", { fg = "#264C84" })
  vim.api.nvim_set_hl(0, "Error", { fg = "#2D4F82", bold = true })
  vim.api.nvim_set_hl(0, "Todo", { fg = "#F5F7F9", bg = "#2B548E", bold = true })
  vim.api.nvim_set_hl(0, "DiagnosticError", { fg = "#2D4F82" })
  vim.api.nvim_set_hl(0, "DiagnosticWarn", { fg = "#274578" })
  vim.api.nvim_set_hl(0, "DiagnosticInfo", { fg = "#273F63" })
  vim.api.nvim_set_hl(0, "DiagnosticHint", { fg = "#5A6E87" })
  vim.api.nvim_set_hl(0, "DiagnosticUnderlineError", { sp = "#2D4F82", underline = true })
  vim.api.nvim_set_hl(0, "DiagnosticUnderlineWarn", { sp = "#274578", underline = true })
  vim.api.nvim_set_hl(0, "@comment", { fg = "#5A6E87", italic = true })
  vim.api.nvim_set_hl(0, "@keyword", { fg = "#264C84", bold = true })
  vim.api.nvim_set_hl(0, "@string", { fg = "#2D4F82" })
  vim.api.nvim_set_hl(0, "@number", { fg = "#274578" })
  vim.api.nvim_set_hl(0, "@float", { fg = "#274578" })
  vim.api.nvim_set_hl(0, "@function", { fg = "#273F63" })
  vim.api.nvim_set_hl(0, "@function.call", { fg = "#273F63" })
  vim.api.nvim_set_hl(0, "@method", { fg = "#273F63" })
  vim.api.nvim_set_hl(0, "@method.call", { fg = "#273F63" })
  vim.api.nvim_set_hl(0, "@type", { fg = "#2A436B" })
  vim.api.nvim_set_hl(0, "@type.builtin", { fg = "#2A436B" })
  vim.api.nvim_set_hl(0, "@variable", { fg = "#2A333C" })
  vim.api.nvim_set_hl(0, "@parameter", { fg = "#2A333C", italic = true })
  vim.api.nvim_set_hl(0, "@property", { fg = "#2A333C" })
  vim.api.nvim_set_hl(0, "@constant", { fg = "#274578" })
  vim.api.nvim_set_hl(0, "@constructor", { fg = "#2A436B" })
  vim.api.nvim_set_hl(0, "@punctuation.bracket", { fg = "#243548" })
  vim.api.nvim_set_hl(0, "@punctuation.delimiter", { fg = "#243548" })
  vim.api.nvim_set_hl(0, "@tag", { fg = "#264C84" })
  vim.api.nvim_set_hl(0, "@tag.attribute", { fg = "#2A333C" })
  vim.api.nvim_set_hl(0, "@tag.delimiter", { fg = "#243548" })

  -- ── Terminal colors ────────────────────────────────────────────────────────
  vim.g.terminal_color_0     = "#353C42"
  vim.g.terminal_color_8 = "#5C666E"
  vim.g.terminal_color_1     = "#AE344B"
  vim.g.terminal_color_9 = "#A4243C"
  vim.g.terminal_color_2     = "#27724E"
  vim.g.terminal_color_10 = "#1A6541"
  vim.g.terminal_color_3     = "#8A6814"
  vim.g.terminal_color_11 = "#7A5A0A"
  vim.g.terminal_color_4     = "#2E5B91"
  vim.g.terminal_color_12 = "#204E86"
  vim.g.terminal_color_5     = "#5B4094"
  vim.g.terminal_color_13 = "#4D2F8C"
  vim.g.terminal_color_6     = "#256D7E"
  vim.g.terminal_color_14 = "#186071"
  vim.g.terminal_color_7     = "#5A636B"
  vim.g.terminal_color_15 = "#454E56"
end

M.setup()
return M
