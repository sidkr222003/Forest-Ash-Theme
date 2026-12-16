-- Forest Ash Theme — Neovim/Vim Lua Colorscheme
-- Generated: 2026-12-16
-- Usage: place in ~/.config/nvim/colors/forest-ash.lua
--        then add  vim.cmd("colorscheme forest-ash")  to your init.lua
-- Compatible with: Neovim 0.8+, Vim 9+ (via vim.api shim)

local M = {}

M.colors = {
  bg        = "#F6F9F7",
  fg        = "#2C3D2F",
  accent    = "#236E45",
  ui_bg     = "#ECF2EF",
  selection = "#C8DAD0",
  comment   = "#5A7A65",
  keyword   = "#217244",
  string    = "#257049",
  func      = "#235C3E",
  type      = "#276344",
  number    = "#226B47",
  variable  = "#2A3C2D",
}

function M.setup()
  vim.o.background = "light"
  vim.cmd("highlight clear")
  if vim.fn.exists("syntax_on") then vim.cmd("syntax reset") end
  vim.g.colors_name = "Forest Ash Bamboo Midnight Light"

  -- ── Highlights ─────────────────────────────────────────────────────────────
  vim.api.nvim_set_hl(0, "Normal", { fg = "#2C3D2F", bg = "#F6F9F7" })
  vim.api.nvim_set_hl(0, "NormalFloat", { fg = "#2C3D2F", bg = "#ECF2EF" })
  vim.api.nvim_set_hl(0, "NormalNC", { fg = "#2C3D2Fcc", bg = "#F6F9F7" })
  vim.api.nvim_set_hl(0, "CursorLine", { bg = "#F6F9F730" })
  vim.api.nvim_set_hl(0, "CursorLineNr", { fg = "#2C3D2F", bold = true })
  vim.api.nvim_set_hl(0, "LineNr", { fg = "#5B7260" })
  vim.api.nvim_set_hl(0, "Visual", { bg = "#C8DAD0" })
  vim.api.nvim_set_hl(0, "VisualNOS", { bg = "#C8DAD0" })
  vim.api.nvim_set_hl(0, "Search", { fg = "#F6F9F7", bg = "#236E45" })
  vim.api.nvim_set_hl(0, "IncSearch", { fg = "#F6F9F7", bg = "#217244" })
  vim.api.nvim_set_hl(0, "MatchParen", { fg = "#236E45", bold = true })
  vim.api.nvim_set_hl(0, "StatusLine", { fg = "#2C3D2F", bg = "#ECF2EF" })
  vim.api.nvim_set_hl(0, "StatusLineNC", { fg = "#2C3D2F88", bg = "#ECF2EF" })
  vim.api.nvim_set_hl(0, "TabLine", { fg = "#2C3D2F88", bg = "#ECF2EF" })
  vim.api.nvim_set_hl(0, "TabLineSel", { fg = "#2C3D2F", bg = "#F6F9F7" })
  vim.api.nvim_set_hl(0, "TabLineFill", { bg = "#ECF2EF" })
  vim.api.nvim_set_hl(0, "WinSeparator", { fg = "#CFD7D2" })
  vim.api.nvim_set_hl(0, "VertSplit", { fg = "#CFD7D2" })
  vim.api.nvim_set_hl(0, "Pmenu", { fg = "#2C3D2F", bg = "#ECF2EF" })
  vim.api.nvim_set_hl(0, "PmenuSel", { fg = "#F6F9F7", bg = "#236E45" })
  vim.api.nvim_set_hl(0, "PmenuSbar", { bg = "#ECF2EF" })
  vim.api.nvim_set_hl(0, "PmenuThumb", { bg = "#236E45" })
  vim.api.nvim_set_hl(0, "SignColumn", { bg = "#ECF2EF" })
  vim.api.nvim_set_hl(0, "FoldColumn", { fg = "#5A7A65", bg = "#ECF2EF" })
  vim.api.nvim_set_hl(0, "Folded", { fg = "#5A7A65", bg = "#ECF2EF" })
  vim.api.nvim_set_hl(0, "ErrorMsg", { fg = "#257049" })
  vim.api.nvim_set_hl(0, "WarningMsg", { fg = "#226B47" })
  vim.api.nvim_set_hl(0, "Question", { fg = "#235C3E" })
  vim.api.nvim_set_hl(0, "MoreMsg", { fg = "#235C3E" })
  vim.api.nvim_set_hl(0, "DiffAdd", { bg = "#226B4730" })
  vim.api.nvim_set_hl(0, "DiffChange", { bg = "#236E4530" })
  vim.api.nvim_set_hl(0, "DiffDelete", { bg = "#25704930" })
  vim.api.nvim_set_hl(0, "DiffText", { bg = "#236E4560" })
  vim.api.nvim_set_hl(0, "Comment", { fg = "#5A7A65", italic = true })
  vim.api.nvim_set_hl(0, "Keyword", { fg = "#217244", bold = true })
  vim.api.nvim_set_hl(0, "Statement", { fg = "#217244" })
  vim.api.nvim_set_hl(0, "Conditional", { fg = "#217244" })
  vim.api.nvim_set_hl(0, "Repeat", { fg = "#217244" })
  vim.api.nvim_set_hl(0, "Operator", { fg = "#2C3D2F" })
  vim.api.nvim_set_hl(0, "String", { fg = "#257049" })
  vim.api.nvim_set_hl(0, "Number", { fg = "#226B47" })
  vim.api.nvim_set_hl(0, "Float", { fg = "#226B47" })
  vim.api.nvim_set_hl(0, "Boolean", { fg = "#226B47" })
  vim.api.nvim_set_hl(0, "Identifier", { fg = "#2A3C2D" })
  vim.api.nvim_set_hl(0, "Function", { fg = "#235C3E" })
  vim.api.nvim_set_hl(0, "Type", { fg = "#276344" })
  vim.api.nvim_set_hl(0, "TypeDef", { fg = "#276344" })
  vim.api.nvim_set_hl(0, "StorageClass", { fg = "#217244" })
  vim.api.nvim_set_hl(0, "Structure", { fg = "#276344" })
  vim.api.nvim_set_hl(0, "Constant", { fg = "#226B47" })
  vim.api.nvim_set_hl(0, "PreProc", { fg = "#217244" })
  vim.api.nvim_set_hl(0, "Include", { fg = "#217244" })
  vim.api.nvim_set_hl(0, "Define", { fg = "#217244" })
  vim.api.nvim_set_hl(0, "Macro", { fg = "#236E45" })
  vim.api.nvim_set_hl(0, "Special", { fg = "#236E45" })
  vim.api.nvim_set_hl(0, "Delimiter", { fg = "#2C3D2F" })
  vim.api.nvim_set_hl(0, "Tag", { fg = "#217244" })
  vim.api.nvim_set_hl(0, "Error", { fg = "#257049", bold = true })
  vim.api.nvim_set_hl(0, "Todo", { fg = "#F6F9F7", bg = "#236E45", bold = true })
  vim.api.nvim_set_hl(0, "DiagnosticError", { fg = "#257049" })
  vim.api.nvim_set_hl(0, "DiagnosticWarn", { fg = "#226B47" })
  vim.api.nvim_set_hl(0, "DiagnosticInfo", { fg = "#235C3E" })
  vim.api.nvim_set_hl(0, "DiagnosticHint", { fg = "#5A7A65" })
  vim.api.nvim_set_hl(0, "DiagnosticUnderlineError", { sp = "#257049", underline = true })
  vim.api.nvim_set_hl(0, "DiagnosticUnderlineWarn", { sp = "#226B47", underline = true })
  vim.api.nvim_set_hl(0, "@comment", { fg = "#5A7A65", italic = true })
  vim.api.nvim_set_hl(0, "@keyword", { fg = "#217244", bold = true })
  vim.api.nvim_set_hl(0, "@string", { fg = "#257049" })
  vim.api.nvim_set_hl(0, "@number", { fg = "#226B47" })
  vim.api.nvim_set_hl(0, "@float", { fg = "#226B47" })
  vim.api.nvim_set_hl(0, "@function", { fg = "#235C3E" })
  vim.api.nvim_set_hl(0, "@function.call", { fg = "#235C3E" })
  vim.api.nvim_set_hl(0, "@method", { fg = "#235C3E" })
  vim.api.nvim_set_hl(0, "@method.call", { fg = "#235C3E" })
  vim.api.nvim_set_hl(0, "@type", { fg = "#276344" })
  vim.api.nvim_set_hl(0, "@type.builtin", { fg = "#276344" })
  vim.api.nvim_set_hl(0, "@variable", { fg = "#2A3C2D" })
  vim.api.nvim_set_hl(0, "@parameter", { fg = "#2A3C2D", italic = true })
  vim.api.nvim_set_hl(0, "@property", { fg = "#2A3C2D" })
  vim.api.nvim_set_hl(0, "@constant", { fg = "#226B47" })
  vim.api.nvim_set_hl(0, "@constructor", { fg = "#276344" })
  vim.api.nvim_set_hl(0, "@punctuation.bracket", { fg = "#2C3D2F" })
  vim.api.nvim_set_hl(0, "@punctuation.delimiter", { fg = "#2C3D2F" })
  vim.api.nvim_set_hl(0, "@tag", { fg = "#217244" })
  vim.api.nvim_set_hl(0, "@tag.attribute", { fg = "#2A3C2D" })
  vim.api.nvim_set_hl(0, "@tag.delimiter", { fg = "#2C3D2F" })

  -- ── Terminal colors ────────────────────────────────────────────────────────
  vim.g.terminal_color_0     = "#353C42"
  vim.g.terminal_color_8 = "#5C666E"
  vim.g.terminal_color_1     = "#B3363A"
  vim.g.terminal_color_9 = "#AA262A"
  vim.g.terminal_color_2     = "#267344"
  vim.g.terminal_color_10 = "#196637"
  vim.g.terminal_color_3     = "#886B14"
  vim.g.terminal_color_11 = "#785D0A"
  vim.g.terminal_color_4     = "#2D608E"
  vim.g.terminal_color_12 = "#1F5383"
  vim.g.terminal_color_5     = "#634094"
  vim.g.terminal_color_13 = "#562F8C"
  vim.g.terminal_color_6     = "#23756E"
  vim.g.terminal_color_14 = "#176861"
  vim.g.terminal_color_7     = "#5A636B"
  vim.g.terminal_color_15 = "#454E56"
end

M.setup()
return M
