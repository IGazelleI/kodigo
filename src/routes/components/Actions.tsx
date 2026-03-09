import { useMemo, useState, type ReactElement } from 'react';
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useIndex, SupportedLanguages } from './useIndex';
import ax from '@/utilities/axios';

// Export
export default function Actions(): ReactElement {

    // Hooks
    const { editorRef, language, setLanguage, setOutput } = useIndex();

    // Memo
    const axios = useMemo<typeof ax>(function () {

        // Intercept request
        ax.interceptors.request.use(function (config) {

            // Include start time
            config.metadata = {
                startTime: Date.now()
            };

            // Return
            return config;
        }, function (error) {
            return Promise.reject(error);
        });

        // Interface response
        ax.interceptors.response.use(function (response) {

            // End time
            response.config.metadata.endTime = Date.now();

            // Retturn
            return response;
        }, function (error) {

            // Include end time
            if (error.config) {
                error.config.metadata.endTime = Date.now();
            }

            // Return
            return Promise.reject(error);
        });

        // Return
        return ax;
    }, []);

    // States
    const [open, toggleOpen] = useState<boolean>(false);
    const [isRunning, toggleRunning] = useState<boolean>(false);

    // Return
    return (
        <div className="m-3">
            <div className="flex justify-between align-center">
                <Popover open={open} onOpenChange={toggleOpen}>
                    <PopoverTrigger asChild>
                        <Button
                            variant="outline"
                            role="combobox"
                            aria-expanded={open}
                            className="w-[200px] justify-between"
                        >
                            {language.name}
                            <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[200px] bg-white p-0">
                        <Command>
                            <CommandInput placeholder="Search language..." />
                            <CommandList>
                                <CommandEmpty>
                                    No results found.
                                </CommandEmpty>
                                <CommandGroup>
                                    {SupportedLanguages.map(({ id, name }) => (
                                        <CommandItem
                                            key={id}
                                            value={id}
                                            onSelect={() => {
                                                setLanguage(SupportedLanguages.find((lang) => lang.id == id)!);
                                                toggleOpen(false);
                                            }}
                                        >
                                            <CheckIcon
                                                className={cn('mr-2 h-4 w-4', id === language.id ? 'opacity-100' : 'opacity-0')}
                                            />
                                            {name}
                                        </CommandItem>
                                    ))}
                                </CommandGroup>
                            </CommandList>
                        </Command>
                    </PopoverContent>
                </Popover>
                <Button
                    variant="default"
                    className="cursor-pointer"
                    disabled={isRunning}
                    onClick={() => {
                        toggleRunning(true);
                        setOutput(undefined);
                        axios.post(`languages/${language.id}/execute`, {
                            code: editorRef.current?.getValue()
                        })
                            .then((res) => {
                                setOutput({
                                    ...res.data,
                                    duration: res.config.metadata.endTime - res.config.metadata.startTime
                                });
                            })
                            .finally(() => {
                                toggleRunning(false);
                            })
                    }}
                >
                    {isRunning ? (
                        <>
                            <div className="border-t p-2 rounded-[50%] animate-spin"></div>
                        </>
                    ) : 'Run'}
                </Button>
            </div>
        </div>
    );
}