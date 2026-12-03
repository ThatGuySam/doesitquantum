# Does It Quantum file scanner

Experimental and unreleased. This read-only scanner reports static evidence of
post-quantum and classical public-key algorithms in selected files. It cannot
establish which algorithms an application enables or negotiates. Finding
post-quantum code in a file does not show that a connection uses it.

Stage 1 follows the scanner memo and decision 24. The CLI, fixture results and
local smoke reports will be checked in here. The scanner treats input files as
data and makes no network connections.
